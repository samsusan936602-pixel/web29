/**
 * Final image optimization pass:
 * 1. Find all products with images < 40KB
 * 2. Try to download HD versions from Amazon (SL1000)
 * 3. For Amazon-sourced images already on disk, try upgrading the URL
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const axios = require('axios');
const cheerio = require('cheerio');

const UA = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64; rv:121.0) Gecko/20100101 Firefox/121.0',
];
function getUA() { return UA[Math.floor(Math.random() * UA.length)]; }
function delay(ms) { return new Promise(r => setTimeout(r, ms)); }

function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) { resolve(destPath); return; }
    const file = fs.createWriteStream(destPath);
    const proto = url.startsWith('https') ? https : require('http');
    proto.get(url, {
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

async function searchAmazonHD(productName) {
  const url = `https://www.amazon.com/s?k=${encodeURIComponent(productName.substring(0, 60))}&ref=nb_sb_noss`;
  try {
    const resp = await axios.get(url, {
      headers: { 'User-Agent': getUA(), 'Accept': 'text/html', 'Accept-Language': 'en-US,en;q=0.9' },
      timeout: 12000,
    });
    const $ = cheerio.load(resp.data);
    let bestMatch = null;
    $('[data-component-type="s-search-result"]').each((i, el) => {
      if (i > 8) return;
      const $el = $(el);
      const name = $el.find('h2 a span, h2 span').first().text().trim().toLowerCase();
      const img = $el.find('img.s-image').first().attr('src') || '';
      const similarity = nameSimilarity(productName.toLowerCase(), name);
      if (similarity > 0.25 && img.startsWith('http')) {
        const hdImg = img
          .replace(/\._AC_UL\d+_/, '._AC_SL1000_')
          .replace(/\._AC_UY\d+_/, '._AC_SL1000_')
          .replace(/\._AC_\w+_/, '._AC_SL1000_')
          .replace(/\._SL\d+_/, '._SL1000_');
        if (!bestMatch || similarity > bestMatch.similarity) {
          bestMatch = { image: hdImg, similarity, name };
        }
      }
    });
    return bestMatch ? bestMatch.image : null;
  } catch (e) { return null; }
}

function nameSimilarity(a, b) {
  const wordsA = a.split(/\s+/).filter(w => w.length > 2);
  const wordsB = new Set(b.split(/\s+/).filter(w => w.length > 2));
  let matches = 0;
  for (const w of wordsA) { if (wordsB.has(w)) matches++; }
  return matches / Math.max(wordsA.length, 1);
}

async function main() {
  console.log('=== Final Image Optimization ===\n');
  const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
  const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');

  // Find products with images < 40KB
  const smallProducts = [];
  products.forEach(p => {
    const fp = path.join(__dirname, '..', 'public', p.images[0]);
    if (fs.existsSync(fp)) {
      const size = fs.statSync(fp).size / 1024;
      if (size < 40) {
        smallProducts.push({ product: p, currentSize: size, imgPath: fp });
      }
    }
  });

  console.log('Products with images < 40KB:', smallProducts.length);
  smallProducts.forEach(s => console.log('  -', s.product.slug.substring(0, 40), '|', s.currentSize.toFixed(0) + 'KB'));

  let upgraded = 0;
  let failed = 0;

  for (let i = 0; i < smallProducts.length; i++) {
    const { product, currentSize, imgPath } = smallProducts[i];
    process.stdout.write(`\n  [${i+1}/${smallProducts.length}] ${product.slug.substring(0, 40)}... (${currentSize.toFixed(0)}KB) -> `);

    // Search Amazon for HD image
    const hdUrl = await searchAmazonHD(product.name);

    if (hdUrl) {
      const tempPath = imgPath.replace(/\.jpe?g$/i, '_hd2_tmp.jpg');
      try {
        await downloadImage(hdUrl, tempPath);
        const newSize = fs.statSync(tempPath).size / 1024;

        if (newSize > currentSize * 1.3) {
          // Replace old image
          const oldFilename = path.basename(imgPath);
          const usedElsewhere = products.some(p2 => p2 !== product && p2.images.includes(product.images[0]));
          if (!usedElsewhere && fs.existsSync(imgPath)) {
            fs.unlinkSync(imgPath);
          }
          // Rename temp to new file
          const newFilename = 'hd-' + Date.now() + '-' + i + '.jpg';
          const newPath = path.join(PRODUCTS_DIR, newFilename);
          fs.renameSync(tempPath, newPath);
          product.images[0] = '/images/products/' + newFilename;
          console.log(`OK (${newSize.toFixed(0)}KB)`);
          upgraded++;
        } else {
          fs.unlinkSync(tempPath);
          console.log(`SKIP (not bigger: ${newSize.toFixed(0)}KB)`);
          failed++;
        }
      } catch (e) {
        if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
        console.log(`FAIL (${e.message})`);
        failed++;
      }
    } else {
      console.log('FAIL (no Amazon match)');
      failed++;
    }

    await delay(2000 + Math.random() * 2000);
  }

  console.log(`\n=== Results ===`);
  console.log(`  Upgraded: ${upgraded}`);
  console.log(`  Failed: ${failed}`);

  // Final report
  let stillSmall = 0;
  let totalSize = 0;
  products.forEach(p => {
    const fp = path.join(__dirname, '..', 'public', p.images[0]);
    if (fs.existsSync(fp)) {
      const s = fs.statSync(fp).size;
      totalSize += s;
      if (s < 30720) stillSmall++;
    }
  });
  console.log(`  Total image size: ${(totalSize/1024/1024).toFixed(2)}MB`);
  console.log(`  Images still < 30KB: ${stillSmall}`);

  fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
  console.log('\nSaved.');
}

main().catch(console.error);
