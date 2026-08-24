/**
 * Download distinct hero/section images to replace repeated fallback-brewing.jpg
 */
const fs = require('fs');
const path = require('path');
const https = require('https');

const HERO_DIR = path.join(__dirname, '..', 'public', 'images', 'hero');

const imagesToDownload = [
  // Home brewing workspace / equipment
  { url: 'https://images.unsplash.com/photo-1543007631-283050bb3e8c?w=1920&q=80', filename: 'hero-workspace.jpg' },
  // Beer brewing equipment / fermenters
  { url: 'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=1920&q=80', filename: 'hero-fermentation.jpg' },
  // Starter kit / bottles
  { url: 'https://images.unsplash.com/photo-1574519899102-153f8d840c82?w=1920&q=80', filename: 'hero-starter-kits.jpg' },
  // About / workshop
  { url: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1920&q=80', filename: 'hero-about.jpg' },
  // Shop banner
  { url: 'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=1920&q=80', filename: 'hero-shop.jpg' },
  // Bottling
  { url: 'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=1920&q=80', filename: 'hero-bottling.jpg' },
  // Process / craft
  { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80', filename: 'hero-process.jpg' },
];

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) {
      console.log('  SKIP (exists):', path.basename(destPath));
      resolve(destPath);
      return;
    }
    const file = fs.createWriteStream(destPath);
    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8',
      },
      timeout: 15000,
    }, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        file.close();
        fs.unlinkSync(destPath);
        download(response.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (response.statusCode !== 200) {
        file.close();
        if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        reject(new Error('HTTP ' + response.statusCode));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        console.log('  OK:', path.basename(destPath));
        resolve(destPath);
      });
    });
    req.on('error', (err) => {
      file.close();
      if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
      reject(err);
    });
    req.on('timeout', () => {
      req.destroy();
      file.close();
      if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
      reject(new Error('Timeout'));
    });
  });
}

async function main() {
  console.log('=== Downloading distinct hero images ===\n');
  const results = {};
  
  for (const img of imagesToDownload) {
    const destPath = path.join(HERO_DIR, img.filename);
    try {
      await download(img.url, destPath);
      results[img.filename] = true;
    } catch (err) {
      console.error('  FAIL:', img.filename, '-', err.message);
      results[img.filename] = false;
    }
  }
  
  console.log('\n=== Results ===');
  Object.entries(results).forEach(([name, ok]) => {
    console.log(`  ${name}: ${ok ? 'OK' : 'FAILED'}`);
  });
  
  // List all hero images
  console.log('\n=== All hero images ===');
  fs.readdirSync(HERO_DIR).forEach(f => {
    const size = fs.statSync(path.join(HERO_DIR, f)).size;
    console.log(`  ${f} (${(size/1024).toFixed(0)}KB)`);
  });
}

main().catch(console.error);
