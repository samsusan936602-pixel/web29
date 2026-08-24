/**
 * Download all remote images to /public/images/ and update references
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');
const crypto = require('crypto');

const PUBLIC_IMAGES_DIR = path.join(__dirname, '..', 'public', 'images');
const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');
const HERO_DIR = path.join(__dirname, '..', 'public', 'images', 'hero');
const CATEGORY_DIR = path.join(__dirname, '..', 'public', 'images', 'categories');

[PUBLIC_IMAGES_DIR, PRODUCTS_DIR, HERO_DIR, CATEGORY_DIR].forEach(d => {
  if (!fs.existsSync(d)) fs.mkdirSync(d, { recursive: true });
});

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) {
      resolve(destPath);
      return;
    }
    const file = fs.createWriteStream(destPath);
    const protocol = url.startsWith('https') ? https : http;
    
    const req = protocol.get(url, {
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
        reject(new Error('HTTP ' + response.statusCode + ' for ' + url));
        return;
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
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
      reject(new Error('Timeout for ' + url));
    });
  });
}

function urlToFilename(url) {
  const hash = crypto.createHash('md5').update(url).digest('hex').substring(0, 8);
  const urlObj = new URL(url);
  const ext = path.extname(urlObj.pathname) || '.jpg';
  return hash + ext;
}

async function main() {
  console.log('=== Image Download Script ===');
  
  // 1. Collect all URLs from product JSON
  const products = require('../src/lib/data/scraped-products.json');
  const productUrlMap = {}; // url -> local path
  
  let productCount = 0;
  for (const product of products) {
    const newImages = [];
    for (const imgUrl of product.images) {
      if (!imgUrl || imgUrl.startsWith('/images/')) {
        newImages.push(imgUrl);
        continue;
      }
      if (!productUrlMap[imgUrl]) {
        const filename = urlToFilename(imgUrl);
        const localPath = '/images/products/' + filename;
        const destPath = path.join(PRODUCTS_DIR, filename);
        productUrlMap[imgUrl] = { localPath, destPath };
      }
      newImages.push(productUrlMap[imgUrl].localPath);
    }
    product.images = newImages;
    productCount++;
  }
  
  console.log('Product URLs to download:', Object.keys(productUrlMap).length);
  
  // 2. Collect URLs from component files
  const componentFiles = [];
  function walk(dir) {
    fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
      const f = path.join(dir, e.name);
      if (e.isDirectory()) walk(f);
      else if (f.endsWith('.tsx') || f.endsWith('.ts')) componentFiles.push(f);
    });
  }
  walk(path.join(__dirname, '..', 'src'));
  
  const componentUrlMap = {}; // url -> local path
  const componentReplacements = []; // {file, url, localPath}
  
  componentFiles.forEach(f => {
    let content = fs.readFileSync(f, 'utf8');
    const matches = content.match(/https:\/\/(?:images\.unsplash\.com|m\.media-amazon\.com)[^"')\s]+/g);
    if (matches) {
      const unique = [...new Set(matches)];
      unique.forEach(url => {
        let dir, prefix;
        if (url.includes('photo-')) {
          dir = HERO_DIR;
          prefix = '/images/hero/';
        } else {
          dir = PRODUCTS_DIR;
          prefix = '/images/products/';
        }
        if (!componentUrlMap[url]) {
          const filename = urlToFilename(url);
          componentUrlMap[url] = { localPath: prefix + filename, destPath: path.join(dir, filename) };
        }
        const localPath = componentUrlMap[url].localPath;
        // Replace in content - handle all quote types
        content = content.split(url).join(localPath);
        componentReplacements.push({ file: f, url, localPath });
      });
      fs.writeFileSync(f, content, 'utf8');
    }
  });
  
  console.log('Component URLs to download:', Object.keys(componentUrlMap).length);
  
  // 3. Download all unique URLs
  const allUrls = { ...productUrlMap, ...componentUrlMap };
  const totalUrls = Object.keys(allUrls).length;
  console.log('\nTotal unique URLs to download:', totalUrls);
  
  let success = 0;
  let failed = 0;
  const failedUrls = [];
  
  const urls = Object.entries(allUrls);
  // Download in batches of 5
  for (let i = 0; i < urls.length; i += 5) {
    const batch = urls.slice(i, i + 5);
    const results = await Promise.allSettled(
      batch.map(([url, info]) => download(url, info.destPath))
    );
    results.forEach((result, j) => {
      if (result.status === 'fulfilled') {
        success++;
      } else {
        failed++;
        failedUrls.push(batch[j][0]);
        console.error('  FAIL:', batch[j][0].substring(0, 80), '-', result.reason.message);
      }
    });
    process.stdout.write('\r  Progress: ' + (i + batch.length) + '/' + totalUrls + ' (' + success + ' ok, ' + failed + ' fail)');
  }
  
  console.log('\n\nDownload complete: ' + success + ' success, ' + failed + ' failed');
  
  // 4. For failed URLs, replace with a known-good Unsplash image already downloaded
  if (failedUrls.length > 0) {
    console.log('\nReplacing ' + failedUrls.length + ' failed URLs with fallback...');
    const fallbackImg = '/images/hero/fallback-brewing.jpg';
    // Download a fallback if we don't have one
    const fallbackUrl = 'https://images.unsplash.com/photo-1623940179276-7277fd970958?w=800&q=80';
    const fallbackDest = path.join(HERO_DIR, 'fallback-brewing.jpg');
    if (!fs.existsSync(fallbackDest)) {
      try { await download(fallbackUrl, fallbackDest); } catch(e) {}
    }
    
    // Update product JSON
    products.forEach(p => {
      p.images = p.images.map(img => {
        if (failedUrls.includes(img) || (img.startsWith('/images/') && !fs.existsSync(path.join(__dirname, '..', 'public', img)))) {
          return fallbackImg;
        }
        return img;
      });
    });
    
    // Update component files
    componentReplacements.forEach(r => {
      if (failedUrls.includes(r.url)) {
        let content = fs.readFileSync(r.file, 'utf8');
        content = content.split(r.localPath).join(fallbackImg);
        fs.writeFileSync(r.file, content, 'utf8');
      }
    });
  }
  
  // 5. Save updated product JSON
  const jsonPath = path.join(__dirname, '..', 'src', 'lib', 'data', 'scraped-products.json');
  fs.writeFileSync(jsonPath, JSON.stringify(products, null, 2));
  console.log('\nUpdated scraped-products.json');
  
  // 6. Count downloaded files
  const productImgs = fs.readdirSync(PRODUCTS_DIR).filter(f => !f.startsWith('.')).length;
  const heroImgs = fs.readdirSync(HERO_DIR).filter(f => !f.startsWith('.')).length;
  console.log('Files in /public/images/products/:', productImgs);
  console.log('Files in /public/images/hero/:', heroImgs);
  console.log('\nDone!');
}

main().catch(console.error);
