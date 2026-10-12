import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

const outputRoot = resolve(import.meta.dirname, '..');
const themeRoot = join(outputRoot, 'theme');
const importRoot = join(outputRoot, 'import');

function file(path) {
  assert.ok(existsSync(path), `Expected file: ${path}`);
  return readFileSync(path, 'utf8');
}

function treeFiles(path) {
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) => {
    const absolute = join(path, entry.name);
    return entry.isDirectory() ? treeFiles(absolute) : [absolute];
  });
}

const requiredThemeFiles = [
  'layout/theme.liquid',
  'config/settings_schema.json',
  'config/settings_data.json',
  'locales/en.default.json',
  'assets/base.css',
  'assets/theme.js',
  'templates/index.json',
  'templates/product.json',
  'templates/collection.json',
  'templates/cart.json',
  'templates/search.json',
  'templates/page.json',
  'templates/page.contact.json',
  'templates/blog.json',
  'templates/article.json',
  'templates/404.json',
  'sections/header.liquid',
  'sections/footer.liquid',
  'sections/cart-drawer.liquid',
  'sections/batch-ledger-hero.liquid',
  'sections/brew-stage-grid.liquid',
  'sections/featured-collection.liquid',
  'sections/brew-method.liquid',
  'sections/batch-notes.liquid',
  'sections/newsletter.liquid',
  'sections/main-product.liquid',
  'sections/product-recommendations.liquid',
  'sections/main-collection.liquid',
  'sections/main-cart.liquid',
  'sections/main-search.liquid',
  'sections/main-page.liquid',
  'sections/main-blog.liquid',
  'sections/main-article.liquid',
  'sections/main-404.liquid',
  'sections/contact-form.liquid',
  'snippets/card-product.liquid',
  'snippets/icon.liquid'
];

for (const relativePath of requiredThemeFiles) {
  file(join(themeRoot, relativePath));
}

const layout = file(join(themeRoot, 'layout/theme.liquid'));
assert.match(layout, /content_for_header/);
assert.match(layout, /content_for_layout/);
assert.match(layout, /section 'cart-drawer'/);

const footer = file(join(themeRoot, 'sections/footer.liquid'));
assert.match(footer, /shop\.enabled_payment_types/);
assert.match(footer, /payment_type_svg_tag/);
assert.match(footer, /linklists\['brewcraft-footer-shop'\]/, 'Footer must default to the source-equivalent Shop navigation.');
assert.match(footer, /linklists\['brewcraft-footer-company'\]/, 'Footer must default to the source-equivalent Company navigation.');
assert.match(footer, /linklists\['brewcraft-footer-support'\]/, 'Footer must default to the source-equivalent Support navigation.');
assert.match(footer, /settings\.legal_business_name/, 'Footer must render the configured legal business name.');
assert.match(footer, /settings\.business_address/, 'Footer must render the configured business address.');

const settingsSchema = file(join(themeRoot, 'config/settings_schema.json'));
assert.match(settingsSchema, /"id": "legal_business_name"/, 'Theme settings must expose a legal business name field.');

const settingsData = file(join(themeRoot, 'config/settings_data.json'));
assert.match(settingsData, /"legal_business_name": "ADRON LAVENO LLC"/, 'Theme settings must carry the approved legal business name.');
assert.match(settingsData, /"support_email": "support@advaninchbrewcraft\.com"/, 'Theme settings must carry the approved support email.');
assert.match(settingsData, /"business_address": "28323 Hillfield Ln 6\\nCanyon Country, CA 91351\\nUnited States"/, 'Theme settings must carry the approved business address.');

const cartJavaScript = file(join(themeRoot, 'assets/theme.js'));
assert.match(cartJavaScript, /\/cart\/add\.js/);
assert.match(cartJavaScript, /\/cart\/change\.js/);
assert.match(cartJavaScript, /searchParams\.set\('sections'/);
assert.match(cartJavaScript, /application\/json/);
assert.match(cartJavaScript, /data-product-gallery-thumb/);
assert.match(cartJavaScript, /data-product-recommendations/);
assert.match(cartJavaScript, /variant\.featured_media\?\.id \|\|/, 'A variant without assigned media must keep a visible gallery image.');

const productMain = file(join(themeRoot, 'sections/main-product.liquid'));
assert.match(productMain, /name="quantity"/);
assert.match(productMain, /data-product-gallery-thumb/);
assert.match(productMain, /current_variant\.available/, 'Product availability must follow the selected variant, not only the product.');

const productCard = file(join(themeRoot, 'snippets/card-product.liquid'));
assert.match(productCard, /product\.has_only_default_variant/);

const productTemplate = file(join(themeRoot, 'templates/product.json'));
assert.match(productTemplate, /product-recommendations/);

const themeLiquidFiles = treeFiles(themeRoot).filter((path) => path.endsWith('.liquid'));
for (const themeFile of themeLiquidFiles) {
  const source = readFileSync(themeFile, 'utf8').toLowerCase();
  for (const prohibited of ['test mode', 'coming soon', 'not active', 'mock checkout', 'simulated payment']) {
    assert.ok(!source.includes(prohibited), `${themeFile} contains prohibited customer-visible phrase: ${prohibited}`);
  }
}

const products = file(join(importRoot, 'products.csv'));
const productRows = products.trim().split(/\r?\n/);
assert.equal(productRows.length - 1, 100, 'products.csv must contain 100 draft product rows');
assert.match(products, /Status/);
assert.match(products, /draft/);
assert.match(products, /1000/);

for (const relativePath of [
  'image-map.csv',
  'collections.csv',
  'collection-product-map.csv',
  'metafield-map.csv',
  'blog-articles-backup.csv',
  'menus.csv',
  'redirects.csv',
  'product-review-map.csv',
  'source-product-backup.csv'
]) {
  file(join(importRoot, relativePath));
}

assert.ok(existsSync(join(themeRoot, 'assets', 'hero-batch-ledger-workshop-v1.png')));
assert.ok(existsSync(join(themeRoot, 'assets', 'method-batch-ledger-workbench-v1.png')));

const hero = file(join(themeRoot, 'sections/batch-ledger-hero.liquid'));
assert.match(hero, /ledger-hero__meta/, 'Hero must retain the source ledger metadata row.');

const method = file(join(themeRoot, 'sections/brew-method.liquid'));
assert.match(method, /brew-method__ledger/, 'Method image must retain the source workbench ledger overlay.');
assert.match(method, /replace: 'before brew day\.', '<em>before brew day\.<\/em>'/, 'Method heading must retain the source italic accent.');

const batchNotes = file(join(themeRoot, 'sections/batch-notes.liquid'));
assert.match(batchNotes, /for block in section\.blocks/, 'Batch Notes must render source-parity editorial fallback blocks before a Blog is configured.');
assert.match(batchNotes, /replace: 'the workbench\.', '<em>the workbench\.<\/em>'/, 'Batch Notes heading must retain the source italic accent.');

const styles = file(join(themeRoot, 'assets/base.css'));
assert.match(styles, /\.newsletter \{ background: var\(--terracotta\);/, 'Newsletter must retain the source terracotta panel.');
assert.match(styles, /font-size: clamp\(4rem, 7vw, 7\.6rem\)/, 'Hero heading must preserve the source desktop three-line composition.');

const header = file(join(themeRoot, 'sections/header.liquid'));
assert.match(header, /header-navigation--fallback/, 'Header must retain the source navigation when no Shopify menu is selected.');
assert.match(header, /linklists\['brewcraft-main-menu'\]/, 'Header must default to the created Shopify navigation menu.');
assert.match(header, /if cart\.item_count > 0/, 'Header must hide the empty-cart badge to match the source header.');
assert.match(header, /routes\.all_products_collection_url/, 'Header fallback must use Shopify routes instead of hardcoded catalog paths.');
assert.match(header, /routes\.collections_url/, 'Header fallback must use Shopify collection routes instead of hardcoded collection paths.');

const stages = file(join(themeRoot, 'sections/brew-stage-grid.liquid'));
assert.match(stages, /image_asset/, 'Stage cards must support source-confirmed real product-image fallbacks.');

const homepageTemplate = file(join(themeRoot, 'templates/index.json'));
assert.match(homepageTemplate, /Starter kits and the essentials that make brew day easier to organize\./, 'Stage one copy must match the source baseline.');
assert.match(homepageTemplate, /86afde85\.jpg/, 'Stage one must use the source-confirmed real product image asset.');
assert.match(homepageTemplate, /Batch notes \/ issue 04/, 'Batch Notes must retain the source issue label.');
assert.match(homepageTemplate, /Join the batch list/, 'Newsletter CTA must retain the source wording.');
assert.match(styles, /\.ledger-hero__frame \{ width: 100%;/, 'Mobile hero must use the full source viewport width.');
assert.match(styles, /\.ledger-hero__actions \.button \{ width: 100%; \}/, 'Mobile hero CTAs must match the source full-width buttons.');
assert.match(styles, /width: min\(1440px, 100vw\);/, 'Desktop hero frame must match the source full-width 1440px composition.');
assert.match(styles, /padding: clamp\(2rem, 4\.45vw, 4rem\);/, 'Desktop hero panel must align to the source 64px editorial inset.');

console.log(`Theme contract passed: ${requiredThemeFiles.length} required theme files, 100 draft product rows.`);
