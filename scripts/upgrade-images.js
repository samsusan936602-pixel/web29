/**
 * Re-download ALL product images from Amazon at high resolution.
 * Amazon image URLs use size suffixes like _AC_UL320_ (320px thumbnail).
 * We upgrade to _AC_SL1000_ (1000px) or _SL1500_ (1500px) for HD quality.
 *
 * Strategy:
 * 1. For each product, use its sourceUrl to find the Amazon ASIN
 * 2. Construct high-res image URL
 * 3. Download and replace local image
 * 4. For products without sourceUrl, search Amazon by product name
 */
const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const USER_AGENTS = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
];

function getUA() { return USER_AGENTS[Math.floor(Math.random() * USER_AGENTS.length)]; }
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

// Upgrade Amazon image URL to high resolution
function upgradeAmazonUrl(url) {
  if (!url) return null;
  // Common Amazon image URL patterns:
  // https://m.media-amazon.com/images/I/XXXX._AC_UL320_.jpg  -> _AC_SL1000_
  // https://m.media-amazon.com/images/I/XXXX._AC_UY218_.jpg  -> _AC_SL1000_
  // https://m.media-amazon.com/images/I/XXXX._SX300_SY300_.jpg -> _SL1000_
  return url
    .replace(/\._AC_UL\d+_/, '._AC_SL1000_')
    .replace(/\._AC_UY\d+_/, '._AC_SL1000_')
    .replace(/\._SX\d+_SY\d+_/, '._SL1000_')
    .replace(/\._AC_\w+_/, '._AC_SL1000_')
    .replace(/\._SL\d+_/, '._SL1000_');
}

// Search Amazon for product by name, return high-res image
async function searchAmazonImage(productName, category) {
  const searchTerms = [
    productName.substring(0, 60),
    productName.substring(0, 40) + ' brewing',
    category.replace(/-/g, ' ') + ' ' + productName.substring(0, 30),
  ];

  for (const term of searchTerms) {
    try {
      const url = `https://www.amazon.com/s?k=${encodeURIComponent(term)}&ref=nb_sb_noss`;
      const resp = await axios.get(url, {
        headers: { 'User-Agent': getUA(), 'Accept': 'text/html', 'Accept-Language': 'en-US,en;q=0.9' },
        timeout: 12000,
      });
      const $ = cheerio.load(resp.data);
      let bestMatch = null;
      
      $('[data-component-type="s-search-result"]').each((i, el) => {
        if (i > 5) return;
        const $el = $(el);
        const name = $el.find('h2 a span, h2 span').first().text().trim().toLowerCase();
        const img = $el.find('img.s-image').first().attr('src') || '';
        
        // Check if product name matches
        const similarity = nameSimilarity(productName.toLowerCase(), name);
        if (similarity > 0.3 && img.startsWith('http')) {
          if (!bestMatch || similarity > bestMatch.similarity) {
            bestMatch = { image: img, similarity, name };
          }
        }
      });

      if (bestMatch) {
        return upgradeAmazonUrl(bestMatch.image);
      }
    } catch (e) {
      // Continue to next search term
    }
    await delay(1500 + Math.random() * 1500);
  }
  return null;
}

function nameSimilarity(a, b) {
  const wordsA = a.split(/\s+/).filter(w => w.length > 2);
  const wordsB = b.split(/\s+/).filter(w => w.length > 2);
  const setB = new Set(wordsB);
  let matches = 0;
  for (const w of wordsA) {
    if (setB.has(w)) matches++;
  }
  return matches / Math.max(wordsA.length, 1);
}

function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) { resolve(destPath); return; }
    const file = fs.createWriteStream(destPath);
    const protocol = url.startsWith('https') ? https : require('http');
    protocol.get(url, {
      headers: { 'User-Agent': getUA(), 'Accept': 'image/webp,image/apng,image/*,*/*;q=0.8' },
      timeout: 15000,
    }, (resp) => {
      if (resp.statusCode === 301 || resp.statusCode === 302) {
        file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        downloadImage(resp.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (resp.statusCode !== 200) {
        file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        reject(new Error('HTTP ' + resp.statusCode)); return;
      }
      resp.pipe(file); file.on('finish', () => { file.close(); resolve(destPath); });
    }).on('error', (err) => {
      file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath); reject(err);
    }).on('timeout', function() { this.destroy(); file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath); reject(new Error('Timeout')); });
  });
}

async function main() {
  console.log('=== Image Quality Upgrade ===\n');
  
  const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
  const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');
  
  let upgraded = 0;
  let failed = 0;
  let skipped = 0;
  
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    const imgPath = p.images[0];
    if (!imgPath || !imgPath.startsWith('/images/products/')) {
      skipped++;
      continue;
    }
    
    const localPath = path.join(__dirname, '..', 'public', imgPath);
    const currentSize = fs.existsSync(localPath) ? fs.statSync(localPath).size / 1024 : 0;
    
    // Skip if already high quality (> 40KB)
    if (currentSize > 40) {
      skipped++;
      continue;
    }
    
    process.stdout.write(`  [${i+1}/${products.length}] ${p.slug.substring(0, 40)}... (${currentSize.toFixed(0)}KB) -> `);
    
    // Try to find high-res image via Amazon search
    const hdUrl = await searchAmazonImage(p.name, p.category);
    
    if (hdUrl) {
      // Download to a temp file first
      const tempPath = localPath.replace(/\.jpg$/, '_hd_tmp.jpg');
      try {
        await downloadImage(hdUrl, tempPath);
        const newSize = fs.statSync(tempPath).size / 1024;
        
        if (newSize > currentSize * 1.5) {
          // Replace the old image
          fs.unlinkSync(localPath);
          fs.renameSync(tempPath, localPath);
          console.log(`OK (${newSize.toFixed(0)}KB)`);
          upgraded++;
        } else {
          fs.unlinkSync(tempPath);
          console.log(`SKIP (new not much bigger: ${newSize.toFixed(0)}KB)`);
          skipped++;
        }
      } catch (e) {
        if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
        console.log(`FAIL (${e.message})`);
        failed++;
      }
    } else {
      console.log('FAIL (no match found)');
      failed++;
    }
    
    await delay(1000 + Math.random() * 1500);
  }
  
  console.log(`\n=== Results ===`);
  console.log(`  Upgraded: ${upgraded}`);
  console.log(`  Skipped: ${skipped}`);
  console.log(`  Failed: ${failed}`);
  
  // Final size report
  let totalSize = 0;
  let under15 = 0;
  products.forEach(p => {
    const fp = path.join(__dirname, '..', 'public', p.images[0]);
    if (fs.existsSync(fp)) {
      const s = fs.statSync(fp).size;
      totalSize += s;
      if (s < 15000) under15++;
    }
  });
  console.log(`  Total image size: ${(totalSize/1024/1024).toFixed(2)}MB`);
  console.log(`  Images still < 15KB: ${under15}`);
}

main().catch(console.error);
