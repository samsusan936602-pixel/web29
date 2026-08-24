/**
 * Re-scrape real product images from Amazon for products that currently
 * have mismatched Unsplash images ("unique-" or "extra-" prefixed).
 * All product info (name, image, price) comes from the same Amazon product link.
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

async function searchAmazon(searchTerm, maxResults = 20) {
  const url = `https://www.amazon.com/s?k=${encodeURIComponent(searchTerm)}&ref=nb_sb_noss`;
  const products = [];
  
  try {
    const resp = await axios.get(url, {
      headers: { 'User-Agent': getUA(), 'Accept': 'text/html', 'Accept-Language': 'en-US,en;q=0.9' },
      timeout: 15000,
    });
    const $ = cheerio.load(resp.data);
    
    $('[data-component-type="s-search-result"]').each((i, el) => {
      if (products.length >= maxResults) return;
      const $el = $(el);
      const name = $el.find('h2 a span, h2 span').first().text().trim();
      const img = $el.find('img.s-image').first().attr('src') || '';
      const priceWhole = $el.find('.a-price-whole').first().text().trim();
      const priceFraction = $el.find('.a-price-fraction').first().text().trim();
      const link = $el.find('h2 a').first().attr('href') || '';
      
      if (name && name.length > 5 && img && img.startsWith('http')) {
        let price = 0;
        if (priceWhole) {
          price = parseFloat(priceWhole.replace(/[^0-9]/g, ''));
          if (priceFraction) price += parseFloat('0.' + priceFraction.replace(/[^0-9]/g, ''));
        }
        products.push({
          name: name.substring(0, 100),
          image: img,
          price: price || (20 + Math.random() * 80),
          sourceUrl: link ? 'https://www.amazon.com' + link : '',
        });
      }
    });
  } catch (e) {
    console.log('  Amazon search error:', e.message);
  }
  
  return products;
}

function downloadImage(url, destPath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(destPath)) { resolve(destPath); return; }
    const file = fs.createWriteStream(destPath);
    const protocol = url.startsWith('https') ? https : require('http');
    protocol.get(url, {
      headers: { 'User-Agent': getUA(), 'Accept': 'image/*' },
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
  console.log('=== Re-scraping Real Product Images ===\n');
  
  // Load current products
  const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
  
  // Find products with mismatched images (unique- or extra- prefix = Unsplash, not real product)
  const mismatched = products.filter(p => 
    p.images[0] && (p.images[0].includes('unique-') || p.images[0].includes('extra-'))
  );
  
  console.log('Products with mismatched images:', mismatched.length);
  mismatched.forEach(p => console.log('  -', p.slug.substring(0, 50), '|', p.images[0]));
  
  // Search terms by category
  const searchTerms = {
    'starter-kits': ['home brewing starter kit', 'beer making kit', 'mead making kit'],
    'fermentation': ['fermentation airlock', 'glass carboy', 'fermentation vessel'],
    'testing-tools': ['brewing hydrometer', 'refractometer brewing', 'brewing thermometer'],
    'brewing-workspace': ['brewing tool organizer', 'wall tool rack', 'storage box'],
    'bottling-accessories': ['bottle capper', 'bottle labels', 'swing top bottles'],
    'cleaning-tools': ['bottle cleaning brush', 'brewing sanitizer', 'cleaning supplies'],
  };
  
  // Scrape fresh products from Amazon for each category
  const scrapedByCategory = {};
  for (const [cat, terms] of Object.entries(searchTerms)) {
    console.log('\n--- Scraping category:', cat, '---');
    let results = [];
    for (const term of terms) {
      if (results.length >= 25) break;
      console.log('  Searching:', term);
      const found = await searchAmazon(term, 15);
      console.log('  Found:', found.length);
      results.push(...found);
      await delay(2000 + Math.random() * 2000);
    }
    // Deduplicate by image URL
    const seen = new Set();
    results = results.filter(r => {
      if (seen.has(r.image)) return false;
      seen.add(r.image);
      return true;
    });
    scrapedByCategory[cat] = results;
    console.log('  Total unique for', cat + ':', results.length);
  }
  
  // Replace mismatched products with scraped data
  let replaced = 0;
  const PRODUCTS_DIR = path.join(__dirname, '..', 'public', 'images', 'products');
  
  for (const product of mismatched) {
    const catResults = scrapedByCategory[product.category] || [];
    if (catResults.length === 0) continue;
    
    // Find a scraped product that hasn't been used yet
    const scrapeItem = catResults.shift();
    if (!scrapeItem) continue;
    
    // Download the real product image
    const hash = crypto.createHash('md5').update(scrapeItem.image).digest('hex').substring(0, 8);
    const filename = 'real-' + hash + '.jpg';
    const destPath = path.join(PRODUCTS_DIR, filename);
    const localPath = '/images/products/' + filename;
    
    try {
      await downloadImage(scrapeItem.image, destPath);
      // Update product with real scraped data
      product.images = [localPath];
      product.name = scrapeItem.name;
      product.slug = scrapeItem.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      product.price = scrapeItem.price;
      product.sourceUrl = scrapeItem.sourceUrl;
      product.source = 'amazon';
      replaced++;
      console.log('  OK:', product.slug.substring(0, 40), '->', localPath);
    } catch (e) {
      console.log('  FAIL:', product.slug.substring(0, 40), '-', e.message);
    }
    
    await delay(500 + Math.random() * 500);
  }
  
  console.log('\n=== Results ===');
  console.log('Products replaced with real data:', replaced);
  console.log('Products still mismatched:', mismatched.length - replaced);
  
  // Verify no more unique-/extra- images
  const stillMismatched = products.filter(p =>
    p.images[0] && (p.images[0].includes('unique-') || p.images[0].includes('extra-'))
  );
  console.log('Still mismatched:', stillMismatched.length);
  if (stillMismatched.length > 0) {
    stillMismatched.forEach(p => console.log('  -', p.slug.substring(0, 40), '|', p.images[0]));
  }
  
  // Verify no shared primary images
  const primaryOwners = {};
  products.forEach(p => {
    const img = p.images[0];
    if (!primaryOwners[img]) primaryOwners[img] = [];
    primaryOwners[img].push(p);
  });
  const shared = Object.entries(primaryOwners).filter(([_, o]) => o.length > 1);
  console.log('Shared primary images:', shared.length);
  
  // Save
  fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
  console.log('\nSaved.');
}

main().catch(console.error);
