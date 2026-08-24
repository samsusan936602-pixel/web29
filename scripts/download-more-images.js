const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');

// 10 more brewing-related Unsplash images
const urls = [
  'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80',
  'https://images.unsplash.com/photo-1608270586620-248524c67de9?w=800&q=80',
  'https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=800&q=80',
  'https://images.unsplash.com/photo-1585447803935-6f6734e1b0b2?w=800&q=80',
  'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800&q=80',
  'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=80',
  'https://images.unsplash.com/photo-1581093588401-fbb62a02f120?w=800&q=80',
  'https://images.unsplash.com/photo-1623940179276-7277fd970958?w=800&q=80',
  'https://images.unsplash.com/photo-1632209172151-4ee3a47a17a1?w=800&q=80',
  'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800&q=80',
];

function download(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) { resolve(destPath); return; }
    const file = fs.createWriteStream(destPath);
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0 Chrome/120.0.0.0', 'Accept': 'image/*' }, timeout: 15000 }, (resp) => {
      if (resp.statusCode === 301 || resp.statusCode === 302) { file.close(); fs.unlinkSync(destPath); download(resp.headers.location, destPath).then(resolve).catch(reject); return; }
      if (resp.statusCode !== 200) { file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath); reject(new Error('HTTP ' + resp.statusCode)); return; }
      resp.pipe(file); file.on('finish', () => { file.close(); resolve(destPath); });
    }).on('error', (err) => { file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath); reject(err); })
      .on('timeout', function() { this.destroy(); file.close(); if (fs.existsSync(destPath)) fs.unlinkSync(destPath); reject(new Error('Timeout')); });
  });
}

async function main() {
  const downloaded = [];
  for (const url of urls) {
    const hash = crypto.createHash('md5').update(url).digest('hex').substring(0, 8);
    const filename = 'extra-' + hash + '.jpg';
    const destPath = path.join(PRODUCTS_DIR, filename);
    const localPath = '/images/products/' + filename;
    try { await download(url, destPath); downloaded.push(localPath); console.log('OK: ' + filename); }
    catch (err) { console.log('FAIL: ' + filename + ' - ' + err.message); }
  }
  console.log('Downloaded: ' + downloaded.length);

  // Assign to products with shared primary images
  const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
  const primaryOwners = {};
  products.forEach(p => { const img = p.images[0]; if (!primaryOwners[img]) primaryOwners[img] = []; primaryOwners[img].push(p); });

  let idx = 0;
  Object.entries(primaryOwners).forEach(([img, owners]) => {
    if (owners.length <= 1) return;
    for (let i = 1; i < owners.length; i++) {
      if (idx >= downloaded.length) break;
      const oldImg = owners[i].images[0];
      const newImg = downloaded[idx]; idx++;
      owners[i].images[0] = newImg;
      console.log('Reassigned: ' + owners[i].slug.substring(0, 40) + ' | ' + oldImg + ' -> ' + newImg);
    }
  });

  // Verify
  const newOwners = {};
  products.forEach(p => { const img = p.images[0]; if (!newOwners[img]) newOwners[img] = []; newOwners[img].push(p); });
  const stillShared = Object.entries(newOwners).filter(([_, o]) => o.length > 1);
  console.log('\nStill shared: ' + stillShared.length);
  if (stillShared.length > 0) stillShared.forEach(([img, owners]) => console.log('  ' + img + ' -> ' + owners.length));

  fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
  console.log('Saved.');
}

main().catch(console.error);
