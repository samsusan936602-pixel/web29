/**
 * Remove borrowed images from products.
 * Each product keeps ONLY its own original image(s).
 * If an image appears in multiple products, it stays only in the product
 * where it's images[0] (the original scraped image), removed from all others.
 * Products with 1 image are fine.
 */
const fs = require('fs');

const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));

// Step 1: Count how many products use each image
const imageOwnerCount = {};
products.forEach(p => {
  p.images.forEach(img => {
    if (!imageOwnerCount[img]) imageOwnerCount[img] = [];
    imageOwnerCount[img].push(p.slug);
  });
});

// Step 2: Find shared images (appear in >1 product)
const sharedImages = {};
Object.entries(imageOwnerCount).forEach(([img, owners]) => {
  if (owners.length > 1) {
    sharedImages[img] = owners;
  }
});

console.log('=== Shared Image Analysis ===');
console.log('  Total unique images:', Object.keys(imageOwnerCount).length);
console.log('  Images used by >1 product:', Object.keys(sharedImages).length);

// Show top shared images
const topShared = Object.entries(sharedImages).sort((a, b) => b[1].length - a[1].length).slice(0, 10);
console.log('\n  Top shared images:');
topShared.forEach(([img, owners]) => {
  console.log('    ' + img + ' -> ' + owners.length + ' products');
});

// Step 3: For each product, remove images that:
//   - Are shared (appear in other products)
//   - AND are NOT the product's images[0] (original scraped image)
let removedCount = 0;
let productsFixed = 0;

products.forEach(p => {
  const originalLen = p.images.length;
  const primaryImage = p.images[0]; // This is the product's own image
  
  const cleaned = p.images.filter((img, idx) => {
    if (idx === 0) return true; // Always keep images[0]
    // For images[1+], remove if shared with other products
    if (sharedImages[img] && sharedImages[img].length > 1) {
      removedCount++;
      return false;
    }
    return true;
  });

  if (cleaned.length !== originalLen) {
    p.images = cleaned;
    productsFixed++;
  }
});

console.log('\n=== Fix Results ===');
console.log('  Products fixed:', productsFixed);
console.log('  Borrowed images removed:', removedCount);

// Step 4: Verify
let stillShared = 0;
const newOwnerCount = {};
products.forEach(p => {
  p.images.forEach(img => {
    if (!newOwnerCount[img]) newOwnerCount[img] = [];
    newOwnerCount[img].push(p.slug);
  });
});
Object.entries(newOwnerCount).forEach(([img, owners]) => {
  if (owners.length > 1) stillShared++;
});

console.log('  Images still shared after fix:', stillShared);
if (stillShared > 0) {
  console.log('  Remaining shared:');
  Object.entries(newOwnerCount).filter(([_, o]) => o.length > 1).forEach(([img, owners]) => {
    console.log('    ' + img + ' -> ' + owners.length + ': ' + owners.slice(0, 5).join(', '));
  });
}

// Stats
const imgCounts = {};
products.forEach(p => {
  const n = p.images.length;
  imgCounts[n] = (imgCounts[n] || 0) + 1;
});
console.log('\n  Image count distribution:');
Object.entries(imgCounts).sort((a, b) => Number(a[0]) - Number(b[0])).forEach(([n, count]) => {
  console.log('    ' + n + ' image(s): ' + count + ' products');
});

// Verify no empty products
const empty = products.filter(p => p.images.length === 0);
console.log('  Products with 0 images:', empty.length);
if (empty.length > 0) {
  empty.forEach(p => console.log('    EMPTY: ' + p.slug));
}

fs.writeFileSync('src/lib/data/scraped-products.json', JSON.stringify(products, null, 2));
console.log('\nSaved.');
