/**
 * Audit products that share the same primary image (images[0]).
 *
 * Do not automatically assign an unused image to a product: a filename cannot
 * establish that the image actually depicts that product. Review and update
 * image mappings manually after the audit instead.
 */
const fs = require('fs');
const path = require('path');

const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));

// 1. Find all local product image files
const allProductImages = fs.readdirSync('public/images/products')
  .filter(f => f.endsWith('.jpg') || f.endsWith('.png'))
  .map(f => '/images/products/' + f);

console.log('Total product image files on disk:', allProductImages.length);

// 2. Find which images are currently used
const usedImages = new Set();
products.forEach(p => p.images.forEach(img => usedImages.add(img)));

console.log('Images currently used by products:', usedImages.size);

// 3. Find unused images
const unusedImages = allProductImages.filter(img => !usedImages.has(img));
console.log('Unused images available:', unusedImages.length);

// 4. Find shared primary images
const primaryOwners = {};
products.forEach(p => {
  const img = p.images[0];
  if (!primaryOwners[img]) primaryOwners[img] = [];
  primaryOwners[img].push(p);
});

const shared = Object.entries(primaryOwners).filter(([_, owners]) => owners.length > 1);
console.log('\nShared primary images:', shared.length);
shared.forEach(([img, owners]) => {
  console.log('  ' + img + ' -> ' + owners.length + ' products: ' + owners.map(o => o.slug.substring(0, 30)).join(', '));
});

// 5. Final stats
const imgCounts = {};
products.forEach(p => {
  const n = p.images.length;
  imgCounts[n] = (imgCounts[n] || 0) + 1;
});
console.log('\nFinal image count distribution:');
Object.entries(imgCounts).sort((a, b) => Number(a[0]) - Number(b[0])).forEach(([n, count]) => {
  console.log('  ' + n + ' image(s): ' + count + ' products');
});

console.log('\nAudit only: no product data was changed.');
