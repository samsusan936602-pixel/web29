const fs = require('fs');
const path = require('path');

const issues = [];

// 1. Check for fallback images, remote URLs, placeholders
function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (f.match(/\.(tsx?|json)$/)) {
      const c = fs.readFileSync(f, 'utf8');
      if (c.includes('fallback-brewing')) issues.push('IMG: ' + f.replace(/.*src/, 'src') + ' has fallback-brewing');
      if (c.includes('Product title')) issues.push('PLACEHOLDER: ' + f.replace(/.*src/, 'src') + ' has Product title');
      if (c.match(/https:\/\/images\.unsplash\.com/)) issues.push('REMOTE: ' + f.replace(/.*src/, 'src') + ' has unsplash URL');
      if (c.match(/https:\/\/m\.media-amazon\.com/)) issues.push('REMOTE: ' + f.replace(/.*src/, 'src') + ' has amazon URL');
      if (c.match(/https:\/\/images-na\.ssl-images-amazon/)) issues.push('REMOTE: ' + f.replace(/.*src/, 'src') + ' has ssl-amazon URL');
    }
  });
}
walk('src');

// 2. Check all local image references exist
const imgRefs = new Set();
function findImgRefs(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) findImgRefs(f);
    else if (f.match(/\.(tsx?|ts)$/)) {
      const c = fs.readFileSync(f, 'utf8');
      const matches = c.match(/["'`](\/images\/[^"'`\)\s]+)/g) || [];
      matches.forEach(m => imgRefs.add(m.replace(/["'`]/g, '')));
    }
  });
}
findImgRefs('src');

const missing = [];
imgRefs.forEach(ref => {
  const localPath = path.join('public', ref);
  if (!fs.existsSync(localPath)) missing.push(ref);
});

// 3. Product data quality
const products = JSON.parse(fs.readFileSync('src/lib/data/scraped-products.json', 'utf8'));
const badProducts = [];
products.forEach((p, i) => {
  if (!p.name || p.name.length < 5) badProducts.push('  ' + (p.slug || i) + ': short/missing name');
  if (!p.price || p.price <= 0) badProducts.push('  ' + p.slug + ': invalid price');
  if (!p.images || p.images.length === 0) badProducts.push('  ' + p.slug + ': no images');
  if (!p.description || p.description.length < 20) badProducts.push('  ' + p.slug + ': short description');
});

// 4. SEO metadata check
const pages = ['src/app/page.tsx', 'src/app/about/page.tsx', 'src/app/shop/page.tsx', 'src/app/learn/page.tsx', 'src/app/community/page.tsx', 'src/app/contact/page.tsx'];
const seoIssues = [];
pages.forEach(p => {
  if (!fs.existsSync(p)) return;
  const c = fs.readFileSync(p, 'utf8');
  if (!c.includes('export const metadata')) seoIssues.push('  ' + p + ': missing metadata export');
});

console.log('=== 1. Image/URL/Placeholder Issues ===');
if (issues.length === 0) console.log('  None');
else issues.slice(0, 20).forEach(i => console.log(i));

console.log('\n=== 2. Missing Image Files ===');
if (missing.length === 0) console.log('  None - all images exist');
else missing.slice(0, 20).forEach(m => console.log('  ' + m));

console.log('\n=== 3. Product Data Quality ===');
console.log('  Total products:', products.length);
if (badProducts.length === 0) console.log('  All products valid');
else badProducts.slice(0, 10).forEach(b => console.log(b));

console.log('\n=== 4. SEO Metadata ===');
if (seoIssues.length === 0) console.log('  All pages have metadata');
else seoIssues.forEach(s => console.log(s));

console.log('\n=== 5. Site Structure ===');
function countPages(dir) {
  let count = 0;
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) count += countPages(f);
    else if (e.name === 'page.tsx') count++;
  });
  return count;
}
console.log('  Total pages:', countPages('src/app'));
console.log('  Total products:', products.length);
console.log('  Total local images:', (() => {
  let n = 0;
  function cw(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => { if (e.isDirectory()) cw(path.join(d, e.name)); else n++; }); }
  cw('public/images');
  return n;
})());

console.log('\n=== 6. Code Quality Quick Check ===');
const tsFiles = [];
function findTs(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) findTs(f);
    else if (f.endsWith('.tsx')) tsFiles.push(f);
  });
}
findTs('src');
let longFiles = [];
tsFiles.forEach(f => {
  const lines = fs.readFileSync(f, 'utf8').split('\n').length;
  if (lines > 300) longFiles.push(f.replace(/.*src/, 'src') + ' (' + lines + ' lines)');
});
console.log('  Total .tsx files:', tsFiles.length);
if (longFiles.length > 0) {
  console.log('  Large files (>300 lines):');
  longFiles.forEach(f => console.log('    ' + f));
} else {
  console.log('  No excessively large files');
}
