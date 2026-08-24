/**
 * Replace all fallback-brewing.jpg with category-appropriate images
 */
const fs = require('fs');
const path = require('path');

// Category -> hero image mapping for product fallbacks
const categoryHeroMap = {
  'starter-kits': '/images/products/86afde85.jpg',
  'fermentation': '/images/products/5df9a1b5.jpg',
  'testing-tools': '/images/products/3d80aca2.jpg',
  'bottling-accessories': '/images/products/real-ae642646.jpg',
  'cleaning-tools': '/images/products/59583c6a.jpg',
};
const defaultHero = '/images/hero/hero-process.jpg';

// 1. Fix scraped-products.json
const jsonPath = path.join(__dirname, '..', 'src', 'lib', 'data', 'scraped-products.json');
const products = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));

let replacedCount = 0;
products.forEach(p => {
  p.images = p.images.map(img => {
    if (img === '/images/hero/fallback-brewing.jpg') {
      replacedCount++;
      return categoryHeroMap[p.category] || defaultHero;
    }
    return img;
  });
});

fs.writeFileSync(jsonPath, JSON.stringify(products, null, 2));
console.log('Replaced', replacedCount, 'fallback images in scraped-products.json');

// 2. Fix component files
const componentReplacements = {
  'src/components/home/HeroSection.tsx': {
    '/images/hero/fallback-brewing.jpg': '/images/hero/hero-workspace.jpg',
  },
  'src/components/home/CategoryGrid.tsx': {
    '/images/hero/fallback-brewing.jpg': '/images/hero/hero-starter-kits.jpg',
  },
  'src/app/shop/page.tsx': {
    '/images/hero/fallback-brewing.jpg': '/images/hero/hero-shop.jpg',
  },
  'src/app/about/page.tsx': {
    '/images/hero/fallback-brewing.jpg': '/images/hero/hero-about.jpg',
  },
  'src/app/contact/page.tsx': {
    '/images/hero/fallback-brewing.jpg': '/images/hero/hero-about.jpg',
  },
  'src/app/community/page.tsx': {
    '/images/hero/fallback-brewing.jpg': '/images/hero/hero-about.jpg',
  },
  'src/app/learn/page.tsx': {
    '/images/hero/fallback-brewing.jpg': '/images/hero/hero-process.jpg',
  },
};

const baseDir = path.join(__dirname, '..');
let componentReplaced = 0;
Object.entries(componentReplacements).forEach(([relPath, replacements]) => {
  const fullPath = path.join(baseDir, relPath);
  if (!fs.existsSync(fullPath)) {
    console.log('SKIP (not found):', relPath);
    return;
  }
  let content = fs.readFileSync(fullPath, 'utf8');
  Object.entries(replacements).forEach(([old, neu]) => {
    const count = (content.match(new RegExp(old.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g')) || []).length;
    if (count > 0) {
      content = content.split(old).join(neu);
      componentReplaced += count;
      console.log(`  ${relPath}: replaced ${count} occurrences`);
    }
  });
  fs.writeFileSync(fullPath, content, 'utf8');
});

// 3. Fix categories.ts
const catPath = path.join(baseDir, 'src', 'lib', 'data', 'categories.ts');
let catContent = fs.readFileSync(catPath, 'utf8');
const catReplacements = {
  'starter-kits': '/images/products/86afde85.jpg',
  'fermentation': '/images/products/5df9a1b5.jpg',
  'testing-tools': '/images/products/3d80aca2.jpg',
  'bottling-accessories': '/images/products/real-ae642646.jpg',
  'cleaning-tools': '/images/products/59583c6a.jpg',
};
// Find each fallback-brewing in categories.ts and replace with category-appropriate image
// Since categories.ts has a specific structure, we do a global replace first
const catCount = (catContent.match(/fallback-brewing/g) || []).length;
catContent = catContent.split('/images/hero/fallback-brewing.jpg').join('/images/products/3d80aca2.jpg');
// Now set specific ones based on context
catContent = catContent.replace(
  /(slug: "starter-kits"[\s\S]*?image: ")[^"]+/,
  '$1/images/products/86afde85.jpg'
);
catContent = catContent.replace(
  /(slug: "fermentation"[\s\S]*?image: ")[^"]+/,
  '$1/images/products/5df9a1b5.jpg'
);
catContent = catContent.replace(
  /(slug: "testing-tools"[\s\S]*?image: ")[^"]+/,
  '$1/images/products/3d80aca2.jpg'
);
catContent = catContent.replace(
  /(slug: "bottling-accessories"[\s\S]*?image: ")[^"]+/,
  '$1/images/products/real-ae642646.jpg'
);
catContent = catContent.replace(
  /(slug: "cleaning-tools"[\s\S]*?image: ")[^"]+/,
  '$1/images/products/59583c6a.jpg'
);
fs.writeFileSync(catPath, catContent, 'utf8');
console.log(`  categories.ts: replaced ${catCount} occurrences`);

console.log('\nTotal replacements:', replacedCount + componentReplaced + catCount);

// 4. Verify no more fallback-brewing references
let remaining = 0;
function walk(dir) {
  fs.readdirSync(dir, { withFileTypes: true }).forEach(e => {
    const f = path.join(dir, e.name);
    if (e.isDirectory()) walk(f);
    else if (f.endsWith('.tsx') || f.endsWith('.ts') || f.endsWith('.json')) {
      const c = fs.readFileSync(f, 'utf8');
      const m = c.match(/fallback-brewing/g);
      if (m) {
        remaining += m.length;
        console.log('  REMAINING:', f.replace(baseDir, ''), '-', m.length);
      }
    }
  });
}
walk(path.join(baseDir, 'src'));
console.log('\nRemaining fallback-brewing references:', remaining);
