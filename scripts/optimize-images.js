/**
 * Optimize images - convert large JPGs to smaller versions
 * Target: product images < 200KB, hero images < 500KB
 */
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');
const HERO_DIR = path.join(__dirname, '..', 'public', 'images', 'hero');

const PRODUCT_MAX = 200;  // KB
const HERO_MAX = 500;     // KB

function optimizeDir(dir, maxKB) {
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.jpg'));
  let optimized = 0;
  let saved = 0;
  
  for (const f of files) {
    const fp = path.join(dir, f);
    const origSize = fs.statSync(fp).size;
    const origKB = origSize / 1024;
    
    if (origKB <= maxKB) {
      continue; // Already small enough
    }
    
    // Use ffmpeg to re-encode at quality 80, resize if needed
    const tmpPath = fp.replace(/\.jpg$/, '_tmp.jpg');
    try {
      // Quality 80, max dimension 1200px for products, 1920 for hero
      const maxDim = maxKB === HERO_MAX ? 1920 : 1200;
      execSync(`ffmpeg -i "${fp}" -q:v 4 -vf "scale='min(${maxDim},iw)':'min(${maxDim},ih)'" -y "${tmpPath}" 2>NUL`, { stdio: 'pipe' });
      
      const newSize = fs.statSync(tmpPath).size;
      const newKB = newSize / 1024;
      
      if (newKB < origKB) {
        fs.unlinkSync(fp);
        fs.renameSync(tmpPath, fp);
        const diff = (origKB - newKB).toFixed(0);
        saved += (origKB - newKB);
        optimized++;
        console.log(`  ${f}: ${origKB.toFixed(0)}KB -> ${newKB.toFixed(0)}KB (saved ${diff}KB)`);
      } else {
        fs.unlinkSync(tmpPath);
        console.log(`  ${f}: already optimal (${origKB.toFixed(0)}KB)`);
      }
    } catch(e) {
      if (fs.existsSync(tmpPath)) fs.unlinkSync(tmpPath);
      console.log(`  ${f}: SKIP (ffmpeg not available or error)`);
    }
  }
  
  return { optimized, saved };
}

console.log('=== Optimizing Product Images (target < 200KB) ===');
const p = optimizeDir(PRODUCTS_DIR, PRODUCT_MAX);
console.log(`  Optimized: ${p.optimized}, Total saved: ${(p.saved/1024).toFixed(2)}MB`);

console.log('\n=== Optimizing Hero Images (target < 500KB) ===');
const h = optimizeDir(HERO_DIR, HERO_MAX);
console.log(`  Optimized: ${h.optimized}, Total saved: ${(h.saved/1024).toFixed(2)}MB`);

// Final report
console.log('\n=== Final Sizes ===');
let totalSize = 0;
for (const f of fs.readdirSync(PRODUCTS_DIR)) {
  totalSize += fs.statSync(path.join(PRODUCTS_DIR, f)).size;
}
for (const f of fs.readdirSync(HERO_DIR)) {
  totalSize += fs.statSync(path.join(HERO_DIR, f)).size;
}
console.log(`  Total images size: ${(totalSize/1024/1024).toFixed(2)}MB`);
