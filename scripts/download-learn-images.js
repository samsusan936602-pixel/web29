const fs = require('fs');
const path = require('path');
const https = require('https');
const crypto = require('crypto');

const HERO_DIR = path.join(__dirname, '..', 'public', 'images', 'hero');

// 3 unique brewing images for Learn page guides
const urls = [
  { url: 'https://images.unsplash.com/photo-1535992165812-68d1861aa71e?w=800&q=80', name: 'learn-beginner.jpg' },
  { url: 'https://images.unsplash.com/photo-1568643887456-7f3f9e3e3e3e?w=800&q=80', name: 'learn-tips.jpg' },
  { url: 'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=800&q=80', name: 'learn-setup.jpg' },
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
  for (const { url, name } of urls) {
    const dest = path.join(HERO_DIR, name);
    try { await download(url, dest); console.log('OK: ' + name); }
    catch (err) { console.log('FAIL: ' + name + ' - ' + err.message); }
  }
  console.log('Done.');
}

main().catch(console.error);
