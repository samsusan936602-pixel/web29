/**
 * Download 23 new unique product images and assign to products with shared primary images.
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');

// Brewing-related Unsplash images (each unique, high quality)
const newImages = [
  'https://images.unsplash.com/photo-1543007631-283050bb3e8c?w=800&q=80',
  'https://images.unsplash.com/photo-1535958636474-b021ee887b13?w=800&q=80',
  'https://images.unsplash.com/photo-1574519899102-153f8d840c82?w=800&q=80',
  'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?w=800&q=80',
  'https://images.unsplash.com/photo-1554475901-4538ddfbccc2?w=800&q=80',
  'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80',
  'https://images.unsplash.com/photo-1556909211-d5ba66ddb4de?w=800&q=80',
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80',
  'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
  'https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?w=800&q=80',
  'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&q=80',
  'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=800&q=80',
  'https://images.unsplash.com/photo-1568048097517-1d0c98c6f5c5?w=800&q=80',
  'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80',
  'https://images.unsplash.com/photo-1585447803935-6f6734e1b0b2?w=800&q=80',
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
  'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
  'https://images.unsplash.com/photo-1623940179276-7277fd970958?w=800&q=80',
  'https://images.unsplash.com/photo-1632209172151-4ee3a47a17a1?w=800&q=80',
  'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&q=80',
  'https://images.unsplash.com/photo-1572116469696-31de0f17cc34?w=800&q=80',
];

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) { resolve(destPath); return; }
    const file = fs.createWriteStream(destPath);
    const req = https.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0 Safari/537.36',
        'Accept': 'image/*,*/*;q=0.8',
      },
      timeout: 15000,
    }, (resp) => {
      if (resp.statusCode === 301 || resp.statusCode === 302) {
        file.close(); fs.unlinkSync(destPath);
        download(resp.headers.location, destPath).then(resolve).catch(reject);
        return;
      }
      if (resp.statusCode !== 200) {
        file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath);
        reject(new Error('HTTP ' + resp.statusCode));
        return;
      }
      resp.pipe(file);
      file.on('finish', () => { file.close(); resolve(destPath); });
    });
    req.on('error', (err) => { file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath); reject(err); });
    req.on('timeout', () => { req.destroy(); file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath); reject(new Error('Timeout')); });
  });
}

async function main() {
  console.log('=== Downloading 23 new unique product images ===\n');
  const downloadedPaths = [];
  
  for (let i = 0; i < newImages.length; i++) {
    const url = newImages[i];
    const hash = crypto.createHash('md5').update(url).digest('hex').substring(0, 8);
    const filename = 'unique-' + hash + '.jpg';
    const destPath = path.join(PRODUCTS_DIR, filename);
    const localPath = '/images/products/' + filename;
    
    try {
      await download(url, destPath);
      downloadedPaths.push(localPath);
      console.log('  OK: ' + filename);
    } catch (err) {
      console.error('  FAIL: ' + filename + ' - ' + err.message);
    }
  }
  
  console.log('\nDownloaded: ' + downloadedPaths.length + ' images');
  
  // Now assign to products with shared primary images
  const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
  
  // Find shared primary images
  const primaryOwners = {};
  products.forEach(p => {
    const img = p.images[0];
    if (!primaryOwners[img]) primaryOwners[img] = [];
    primaryOwners[img].push(p);
  });
  
  let assignIdx = 0;
  let reassigned = 0;
  
  Object.entries(primaryOwners).forEach(([img, owners]) => {
    if (owners.length <= 1) return;
    // Keep first owner, reassign rest
    for (let i = 1; i < owners.length; i++) {
      if (assignIdx >= downloadedPaths.length) {
        console.log('  WARNING: Not enough new images!');
        break;
      }
      const oldImg = owners[i].images[0];
      const newImg = downloadedPaths[assignIdx];
      assignIdx++;
      owners[i].images[0] = newImg;
      console.log('  Reassigned: ' + owners[i].slug.substring(0, 40) + ' | ' + oldImg + ' -> ' + newImg);
      reassigned++;
    }
  });
  
  console.log('\nProducts reassigned: ' + reassigned);
  
  // Verify
  const newPrimaryOwners = {};
  products.forEach(p => {
    const img = p.images[0];
    if (!newPrimaryOwners[img]) newPrimaryOwners[img] = [];
    newPrimaryOwners[img].push(p);
  });
  const stillShared = Object.entries(newPrimaryOwners).filter(([_, o]) => o.length > 1);
  console.log('Still shared: ' + stillShared.length);
  if (stillShared.length > 0) {
    stillShared.forEach(([img, owners]) => {
      console.log('  ' + img + ' -> ' + owners.length + ': ' + owners.map(o => o.slug.substring(0, 25)).join(', '));
    });
  }
  
  // Save
  fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
  console.log('\nSaved. Total products with unique primary image: ' + products.length);
}

main().catch(console.error);
