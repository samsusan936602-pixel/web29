/**
 * Check for image mismatches between shop listing and product detail pages
 * - Shop page shows product.images[0]
 * - Product detail page shows product.images[selectedImage] where selectedImage starts at 0
 * - Category page shows product.images[0]
 * - BestSellers shows product.images[0]
 * - Cart shows product.images[0]
 * - Checkout shows product.images[0]
 *
 * So all should use images[0] as the primary. Let's verify the data is consistent.
 */
const fs = require('fs');
const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));

console.log('=== Product Image Consistency Check ===\n');
console.log('Checking if images[0] is the main display image across all pages...\n');

let issues = [];
let stats = {
  totalProducts: products.length,
  singleImage: 0,
  multiImage: 0,
  identicalImages: 0,
  firstImageEmpty: 0,
};

products.forEach(p => {
  // Check: first image exists and is valid
  if (!p.images || p.images.length === 0) {
    issues.push('CRITICAL: ' + p.slug + ' has NO images');
    return;
  }
  if (!p.images[0] || p.images[0].length < 10) {
    issues.push('CRITICAL: ' + p.slug + ' has empty/invalid first image');
    stats.firstImageEmpty++;
    return;
  }

  // Check: all images are the same (no variety)
  const uniqueImgs = new Set(p.images);
  if (uniqueImgs.size === 1 && p.images.length > 1) {
    issues.push('WARN: ' + p.slug + ' (' + p.name.substring(0, 50) + ') all ' + p.images.length + ' images are identical');
    stats.identicalImages++;
  }

  // Check: any image starting with http (should be local)
  p.images.forEach((img, i) => {
    if (img && img.startsWith('http')) {
      issues.push('CRITICAL: ' + p.slug + ' image[' + i + '] is remote URL: ' + img.substring(0, 80));
    }
  });

  // Stats
  if (p.images.length === 1) stats.singleImage++;
  else stats.multiImage++;

  // Check: first image path format
  if (!p.images[0].startsWith('/images/')) {
    issues.push('WARN: ' + p.slug + ' first image does not start with /images/: ' + p.images[0]);
  }
});

console.log('=== Statistics ===');
console.log('  Total products:', stats.totalProducts);
console.log('  Single image:', stats.singleImage);
console.log('  Multi image:', stats.multiImage);
console.log('  All identical images:', stats.identicalImages);
console.log('  Empty first image:', stats.firstImageEmpty);

console.log('\n=== Issues Found ===');
if (issues.length === 0) {
  console.log('  No issues found - all product images are consistent');
} else {
  console.log('  Found ' + issues.length + ' issues:');
  issues.forEach(i => console.log('  ' + i));
}

// Also check what the shop page, category page, and product page actually render
console.log('\n=== Rendering Check ===');
console.log('Shop page (shop/page.tsx):');
const shopCode = fs.readFileSync('src/app/shop/page.tsx', 'utf8');
const shopImgMatch = shopCode.match(/src=\{product\.images\[(\d+)\]/);
console.log('  Uses: product.images[' + (shopImgMatch ? shopImgMatch[1] : 'NOT FOUND') + ']');

console.log('Category page (shop/[category]/page.tsx):');
const catCode = fs.readFileSync('src/app/shop/[category]/page.tsx', 'utf8');
const catImgMatch = catCode.match(/src=\{product\.images\[(\d+)\]/);
console.log('  Uses: product.images[' + (catImgMatch ? catImgMatch[1] : 'NOT FOUND') + ']');

console.log('Product detail (product/[slug]/page.tsx):');
const prodCode = fs.readFileSync('src/app/product/[slug]/page.tsx', 'utf8');
const prodImgMatch = prodCode.match(/src=\{product\.images\[(\w+)\]/);
console.log('  Uses: product.images[' + (prodImgMatch ? prodImgMatch[1] : 'NOT FOUND') + ']');
// Check what selectedImage initial value is
const selectedMatch = prodCode.match(/useState\((\d+)\)/);
console.log('  selectedImage initial: ' + (selectedMatch ? selectedMatch[1] : 'NOT FOUND'));

console.log('BestSellers (home/BestSellers.tsx):');
const bsCode = fs.readFileSync('src/components/home/BestSellers.tsx', 'utf8');
const bsImgMatch = bsCode.match(/src=\{product\.images\[(\d+)\]/);
console.log('  Uses: product.images[' + (bsImgMatch ? bsImgMatch[1] : 'NOT FOUND') + ']');

console.log('CartDrawer:');
const cdCode = fs.readFileSync('src/components/layout/CartDrawer.tsx', 'utf8');
const cdImgMatch = cdCode.match(/src=\{item\.product\.images\[(\d+)\]/);
console.log('  Uses: item.product.images[' + (cdImgMatch ? cdImgMatch[1] : 'NOT FOUND') + ']');

// Show sample products with multiple different images
console.log('\n=== Sample Products (first 5 with multiple unique images) ===');
let count = 0;
products.forEach(p => {
  if (count >= 5) return;
  const unique = new Set(p.images);
  if (unique.size > 1) {
    console.log('  ' + p.name.substring(0, 50) + ':');
    p.images.forEach((img, i) => console.log('    [' + i + '] ' + img));
    count++;
  }
});
