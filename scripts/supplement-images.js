/**
 * Supplement remaining low-res product images from AliExpress and MoreBeer.
 * Targets products with images < 30KB.
 */
const axios = require('axios');
const cheerio = require('cheerio');
const fs = require('fs');
const path = require('path');
const https = require('https');

const UA = [
  'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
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

// Search AliExpress for product image
async function searchAliExpress(productName) {
  const url = `https://www.aliexpress.com/wholesale?SearchText=${encodeURIComponent(productName.substring(0, 60))}`;
  try {
    const resp = await axios.get(url, {
      headers: { 'User-Agent': getUA(), 'Accept': 'text/html', 'Accept-Language': 'en-US,en;q=0.9' },
      timeout: 12000,
    });
    const $ = cheerio.load(resp.data);
    // Try multiple selectors
    const selectors = [
      'img.product-img',
      'img[data-src]',
      '.manhattan--container--1lP57Ag img',
      'div[class*="product"] img',
      'a[class*="product"] img',
    ];
    for (const sel of selectors) {
      const imgs = $(sel).slice(0, 5).toArray();
      for (const el of imgs) {
        const img = $(el).attr('src') || $(el).attr('data-src') || '';
        if (img && img.includes('ae-pic') || img.includes('alicdn')) {
          // Upgrade to higher resolution
          return img.replace(/_\d+x\d+\./, '_800x800.').replace(/\.\d+x\d+\./, '.800x800.');
        }
      }
    }
  } catch (e) {}
  return null;
}

// Search MoreBeer for product image
async function searchMoreBeer(productName) {
  const url = `https://www.morebeer.com/search?search=${encodeURIComponent(productName.substring(0, 50))}`;
  try {
    const resp = await axios.get(url, {
      headers: { 'User-Agent': getUA(), 'Accept': 'text/html', 'Accept-Language': 'en-US,en;q=0.9' },
      timeout: 12000,
    });
    const $ = cheerio.load(resp.data);
    const imgs = $('img').slice(0, 10).toArray();
    for (const el of imgs) {
      const img = $(el).attr('src') || $(el).attr('data-src') || '';
      const alt = $(el).attr('alt') || '';
      if (img && (img.includes('morebeer') || img.includes('morebeer-com')) && alt.length > 5) {
        if (img.startsWith('//')) return 'https:' + img;
        if (img.startsWith('/')) return 'https://www.morebeer.com' + img;
        return img;
      }
    }
  } catch (e) {}
  return null;
}

// Search Northern Brewer
async function searchNorthernBrewer(productName) {
  const url = `https://www.northernbrewer.com/search?q=${encodeURIComponent(productName.substring(0, 50))}`;
  try {
    const resp = await axios.get(url, {
      headers: { 'User-Agent': getUA(), 'Accept': 'text/html', 'Accept-Language': 'en-US,en;q=0.9' },
      timeout: 12000,
    });
    const $ = cheerio.load(resp.data);
    const imgs = $('img.product-image, img.card-img-top, img').slice(0, 10).toArray();
    for (const el of imgs) {
      const img = $(el).attr('src') || $(el).attr('data-src') || '';
      const alt = $(el).attr('alt') || '';
      if (img && alt.length > 5 && !img.includes('logo') && !img.includes('icon')) {
        if (img.startsWith('//')) return 'https:' + img;
        if (img.startsWith('/')) return 'https://www.northernbrewer.com' + img;
        if (img.startsWith('http')) return img;
      }
    }
  } catch (e) {}
  return null;
}

async function main() {
  console.log('=== Supplement Low-Res Images from AliExpress/MoreBeer/NorthernBrewer ===\n');
  
  const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
  const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');
  
  // Find products with images < 30KB
  const smallProducts = [];
  products.forEach(p => {
    const fp = path.join(__dirname, '..', 'public', p.images[0]);
    if (fs.existsSync(fp)) {
      const size = fs.statSync(fp).size / 1024;
      if (size < 30) {
        smallProducts.push({ product: p, currentSize: size, imgPath: fp });
      }
    }
  });
  
  console.log('Products with small images (<30KB):', smallProducts.length);
  smallProducts.forEach(s => console.log('  -', s.product.slug.substring(0, 45), '|', s.currentSize.toFixed(0) + 'KB', '|', s.product.images[0]));
  
  let upgraded = 0;
  let failed = 0;
  
  for (let i = 0; i < smallProducts.length; i++) {
    const { product, currentSize, imgPath } = smallProducts[i];
    process.stdout.write(`\n  [${i+1}/${smallProducts.length}] ${product.slug.substring(0, 40)}... (${currentSize.toFixed(0)}KB)\n`);
    
    // Generate search terms based on product name and category
    const searchName = product.name.substring(0, 50);
    const categoryTerm = product.category.replace(/-/g, ' ');
    
    let hdUrl = null;
    let source = '';
    
    // Try AliExpress first (good for brewing tools)
    console.log('    Trying AliExpress...');
    hdUrl = await searchAliExpress(searchName);
    if (hdUrl) source = 'aliexpress';
    if (!hdUrl) {
      hdUrl = await searchAliExpress(categoryTerm + ' brewing');
      if (hdUrl) source = 'aliexpress';
    }
    
    // Try MoreBeer
    if (!hdUrl) {
      console.log('    Trying MoreBeer...');
      hdUrl = await searchMoreBeer(searchName);
      if (hdUrl) source = 'morebeer';
    }
    
    // Try Northern Brewer
    if (!hdUrl) {
      console.log('    Trying NorthernBrewer...');
      hdUrl = await searchNorthernBrewer(searchName);
      if (hdUrl) source = 'northernbrewer';
    }
    
    if (!hdUrl) {
      // Try AliExpress with broader terms
      console.log('    Trying AliExpress (broader)...');
      const broadTerms = [
        'home brewing ' + categoryTerm,
        'brewing equipment ' + product.name.split(' ').slice(0, 3).join(' '),
        categoryTerm + ' brewing tools',
      ];
      for (const term of broadTerms) {
        hdUrl = await searchAliExpress(term);
        if (hdUrl) { source = 'aliexpress'; break; }
        await delay(1000);
      }
    }
    
    if (hdUrl) {
      // Download to temp file
      const tempPath = imgPath.replace(/\.jpe?g$/i, '_sup_tmp.jpg');
      try {
        await downloadImage(hdUrl, tempPath);
        const newSize = fs.statSync(tempPath).size / 1024;
        
        if (newSize > currentSize) {
          // Replace old image
          const oldImg = product.images[0];
          const newFilename = 'sup-' + source + '-' + Date.now() + '.jpg';
          const newPath = path.join(PRODUCTS_DIR, newFilename);
          
          fs.renameSync(tempPath, newPath);
          
          // Delete old image file
          if (fs.existsSync(imgPath)) {
            const oldFilename = path.basename(imgPath);
            // Only delete if it's not used by another product
            const usedElsewhere = products.some(p2 => p2 !== product && p2.images.includes(oldImg));
            if (!usedElsewhere) {
              fs.unlinkSync(imgPath);
            }
          }
          
          // Update product
          product.images[0] = '/images/products/' + newFilename;
          console.log(`    OK (${source}): ${newSize.toFixed(0)}KB -> ${newFilename}`);
          upgraded++;
        } else {
          fs.unlinkSync(tempPath);
          console.log(`    SKIP (new not bigger: ${newSize.toFixed(0)}KB)`);
          failed++;
        }
      } catch (e) {
        if (fs.existsSync(tempPath)) fs.unlinkSync(tempPath);
        console.log(`    FAIL: ${e.message}`);
        failed++;
      }
    } else {
      console.log('    FAIL: no image found on any source');
      failed++;
    }
    
    await delay(2000 + Math.random() * 2000);
  }
  
  console.log(`\n=== Results ===`);
  console.log(`  Upgraded: ${upgraded}`);
  console.log(`  Failed: ${failed}`);
  
  // Final report
  let stillSmall = 0;
  products.forEach(p => {
    const fp = path.join(__dirname, '..', 'public', p.images[0]);
    if (fs.existsSync(fp)) {
      const size = fs.statSync(fp).size / 1024;
      if (size < 30) stillSmall++;
    }
  });
  console.log(`  Products still < 30KB: ${stillSmall}`);
  
  // Save
  fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
  console.log('\nSaved.');
}

main().catch(console.error);
