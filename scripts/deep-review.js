const fs = require('fs');
const path = require('path');

const issues = [];

// 1. Check product count
const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
console.log('=== Product Count ===');
console.log('  Total:', products.length);
const byCat = {};
products.forEach(p => { byCat[p.category] = (byCat[p.category] || 0) + 1; });
Object.entries(byCat).forEach(([k, v]) => console.log('  ' + k + ':', v));

// 2. Check for products with very short descriptions
const shortDesc = products.filter(p => !p.description || p.description.length < 30);
console.log('\n=== Short Descriptions ===');
console.log('  Count:', shortDesc.length);
shortDesc.slice(3).forEach(p => console.log('  ' + p.slug.substring(0, 40) + ':', p.description?.substring(0, 50)));

// 3. Check for products without longDescription
const noLongDesc = products.filter(p => !p.longDescription);
console.log('\n=== Missing longDescription ===');
console.log('  Count:', noLongDesc.length);

// 4. Check for products without specs
const noSpecs = products.filter(p => !p.specs || p.specs.length === 0);
console.log('\n=== Missing specs ===');
console.log('  Count:', noSpecs.length);

// 5. Check for products without material
const noMaterial = products.filter(p => !p.material);
console.log('\n=== Missing material ===');
console.log('  Count:', noMaterial.length);

// 6. Check for products with price <= 0
const badPrice = products.filter(p => !p.price || p.price <= 0);
console.log('\n=== Bad prices ===');
console.log('  Count:', badPrice.length);

// 7. Check shared slugs
const slugCount = {};
products.forEach(p => { slugCount[p.slug] = (slugCount[p.slug] || 0) + 1; });
const dupSlugs = Object.entries(slugCount).filter(([_, c]) => c > 1);
console.log('\n=== Duplicate slugs ===');
console.log('  Count:', dupSlugs.length);
dupSlugs.forEach(([s, c]) => console.log('  ' + s + ':', c));

// 8. Check shared IDs
const idCount = {};
products.forEach(p => { idCount[p.id] = (idCount[p.id] || 0) + 1; });
const dupIds = Object.entries(idCount).filter(([_, c]) => c > 1);
console.log('\n=== Duplicate IDs ===');
console.log('  Count:', dupIds.length);

// 9. Check best sellers
const bestSellers = products.filter(p => p.bestSeller);
console.log('\n=== Best Sellers ===');
console.log('  Count:', bestSellers.length);

// 10. Check for broken internal links in tsx files
const tsxFiles = [];
function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (f.endsWith('.tsx')) tsxFiles.push(f);
  });
}
walk('src');

// Check for missing loading.tsx and error boundaries
console.log('\n=== Loading/Error Boundaries ===');
const appDirs = new Set();
function findAppDirs(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    if (e.isDirectory()) {
      const sub = path.join(dir, e.name);
      appDirs.add(sub);
      findAppDirs(sub);
    }
  });
}
findAppDirs('src/app');
const hasError = fs.existsSync('src/app/error.tsx');
const hasNotFound = fs.existsSync('src/app/not-found.tsx');
const hasLoading = fs.existsSync('src/app/loading.tsx');
console.log('  error.tsx:', hasError);
console.log('  not-found.tsx:', hasNotFound);
console.log('  loading.tsx:', hasLoading);

// 11. Check robots.txt and sitemap.xml
console.log('\n=== SEO Files ===');
console.log('  robots.txt:', fs.existsSync('public/robots.txt'));
console.log('  sitemap.xml:', fs.existsSync('public/sitemap.xml'));

// 12. Check for structured data on product pages
const productPage = fs.readFileSync('src/app/product/[slug]/page.tsx', 'utf8');
console.log('\n=== Product Page Structured Data ===');
console.log('  Has JSON-LD:', productPage.includes('application/ld+json'));
console.log('  Has generateMetadata:', productPage.includes('generateMetadata'));

// 13. Check OG image
const layoutContent = fs.readFileSync('src/app/layout.tsx', 'utf8');
console.log('\n=== Open Graph ===');
console.log('  Has OG image:', layoutContent.includes('og:image') || layoutContent.includes('images:'));
console.log('  Has Twitter card:', layoutContent.includes('twitter'));

// 14. Missing features check
console.log('\n=== Missing Features ===');
console.log('  Search functionality (Header):', fs.readFileSync('src/components/layout/Header.tsx', 'utf8').includes('onSubmit') ? 'YES' : 'NO');
console.log('  Newsletter form handler (Footer):', fs.readFileSync('src/components/layout/Footer.tsx', 'utf8').includes('onSubmit') ? 'YES' : 'NO');
console.log('  Product reviews section:', productPage.includes('review') || productPage.includes('Review') ? 'YES' : 'NO');
console.log('  Breadcrumbs structured data:', productPage.includes('BreadcrumbList') ? 'YES' : 'NO');
console.log('  Recently viewed products:', false);
console.log('  Wishlist functionality:', false);
console.log('  Product count badge on category:', false);
