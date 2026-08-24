/**
 * Fix product image arrays:
 * 1. Remove hero images from product images arrays
 * 2. Ensure each product has at least 2 unique images
 * 3. Fix products with all identical images
 */
const fs = require('fs');
const path = require('path');

const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));

// Collect all unique product images by category
const productImagesByCategory = {};
products.forEach(p => {
  if (!productImagesByCategory[p.category]) productImagesByCategory[p.category] = [];
  p.images.forEach(img => {
    if (img.startsWith('/images/products/') && !productImagesByCategory[p.category].includes(img)) {
      productImagesByCategory[p.category].push(img);
    }
  });
});

console.log('=== Product Images by Category ===');
Object.entries(productImagesByCategory).forEach(([cat, imgs]) => {
  console.log('  ' + cat + ': ' + imgs.length + ' unique product images');
});

let fixedCount = 0;

products.forEach(p => {
  const originalCount = p.images.length;
  
  // Step 1: Remove hero images from product images array
  let cleanedImages = p.images.filter(img => img.startsWith('/images/products/'));
  
  // Step 2: Remove duplicates within the same product
  const seen = new Set();
  cleanedImages = cleanedImages.filter(img => {
    if (seen.has(img)) return false;
    seen.add(img);
    return true;
  });
  
  // Step 3: If less than 2 images, borrow from same category
  if (cleanedImages.length < 2) {
    const categoryPool = productImagesByCategory[p.category] || [];
    const existing = new Set(cleanedImages);
    
    for (const img of categoryPool) {
      if (cleanedImages.length >= 3) break;
      if (!existing.has(img)) {
        cleanedImages.push(img);
        existing.add(img);
      }
    }
  }
  
  // Step 4: Ensure at least 2 images (cross-category fallback if needed)
  if (cleanedImages.length < 2) {
    const allProductImgs = Object.values(productImagesByCategory).flat();
    const existing = new Set(cleanedImages);
    for (const img of allProductImgs) {
      if (cleanedImages.length >= 2) break;
      if (!existing.has(img)) {
        cleanedImages.push(img);
        existing.add(img);
      }
    }
  }
  
  if (cleanedImages.length !== originalCount || JSON.stringify(cleanedImages) !== JSON.stringify(p.images)) {
    p.images = cleanedImages;
    fixedCount++;
  }
});

console.log('\n=== Fix Results ===');
console.log('  Products fixed:', fixedCount);
console.log('  Products unchanged:', products.length - fixedCount);

// Verify: no hero images in product arrays
let heroInProducts = 0;
products.forEach(p => {
  p.images.forEach(img => {
    if (img.includes('/hero/')) {
      heroInProducts++;
      console.log('  STILL HAS HERO: ' + p.slug + ' -> ' + img);
    }
  });
});
console.log('  Hero images remaining in product arrays:', heroInProducts);

// Verify: no products with all identical images
let identicalCount = 0;
products.forEach(p => {
  const unique = new Set(p.images);
  if (unique.size === 1 && p.images.length > 1) {
    identicalCount++;
    console.log('  STILL IDENTICAL: ' + p.slug + ' (' + p.images.length + ' same images)');
  }
});
console.log('  Products with all identical images:', identicalCount);

// Verify: every product has at least 2 images
let lessThan2 = 0;
products.forEach(p => {
  if (p.images.length < 2) {
    lessThan2++;
    console.log('  LESS THAN 2: ' + p.slug + ' (' + p.images.length + ' images)');
  }
});
console.log('  Products with less than 2 images:', lessThan2);

// Save
fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
console.log('\nSaved updated scraped-products.json');

// Show sample
console.log('\n=== Sample Fixed Products ===');
let shown = 0;
products.forEach(p => {
  if (shown >= 5) return;
  if (p.images.length >= 2) {
    console.log('  ' + p.name.substring(0, 50) + ':');
    p.images.forEach((img, i) => console.log('    [' + i + '] ' + img));
    shown++;
  }
});
