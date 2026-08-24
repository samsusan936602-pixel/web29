/**
 * Fix product images:
 * 1. Remove ALL hero images from product images arrays
 * 2. Remove ALL duplicate images within same product
 * 3. Do NOT borrow images from other products
 * 4. Each product keeps only its own unique product images
 */
const fs = require('fs');
const path = require('path');

const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));

let fixedCount = 0;
let removedHero = 0;
let removedDup = 0;
let singleImageProducts = [];

products.forEach(p => {
  const originalLen = p.images.length;
  let cleaned = p.images.filter(img => {
    if (img.includes('/hero/')) {
      removedHero++;
      return false;
    }
    return true;
  });

  // Remove duplicates within same product (keep first occurrence)
  const seen = new Set();
  const beforeDup = cleaned.length;
  cleaned = cleaned.filter(img => {
    if (seen.has(img)) return false;
    seen.add(img);
    return true;
  });
  removedDup += beforeDup - cleaned.length;

  if (cleaned.length !== originalLen) {
    p.images = cleaned;
    fixedCount++;
  }

  if (cleaned.length === 1) {
    singleImageProducts.push({ slug: p.slug, name: p.name, image: cleaned[0] });
  }
});

console.log('=== Fix Results ===');
console.log('  Products fixed:', fixedCount);
console.log('  Hero images removed:', removedHero);
console.log('  Duplicate images removed:', removedDup);
console.log('  Products with 1 image:', singleImageProducts.length);
console.log('  Products with 0 images:', products.filter(p => p.images.length === 0).length);

if (singleImageProducts.length > 0 && singleImageProducts.length <= 30) {
  console.log('\n=== Single-Image Products ===');
  singleImageProducts.forEach(p => console.log('  ' + p.slug + ': ' + p.image));
}

// Verify no hero images remain
let heroRemaining = 0;
products.forEach(p => p.images.forEach(img => { if (img.includes('/hero/')) heroRemaining++; }));
console.log('\n  Hero images remaining:', heroRemaining);

// Verify no duplicates within products
let dupRemaining = 0;
products.forEach(p => {
  const s = new Set(p.images);
  if (s.size !== p.images.length) dupRemaining++;
});
console.log('  Products with internal duplicates:', dupRemaining);

fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
console.log('\nSaved.');
