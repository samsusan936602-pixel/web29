import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, resolve } from 'node:path';

const outputRoot = resolve(import.meta.dirname, '..');
const sourceRoot = resolve(outputRoot, '..');
const importRoot = join(outputRoot, 'import');
const imageRoot = join(importRoot, 'images');
const sourceBackupRoot = join(importRoot, 'source-page-backup');
const products = JSON.parse(readFileSync(join(sourceRoot, 'src/lib/data/scraped-products.json'), 'utf8'));

const collectionDefinitions = [
  ['starter-kits', 'Starter Kits', 'Everything needed to begin a small-batch setup.'],
  ['fermentation', 'Fermentation', 'Vessels and accessories for a considered fermentation process.'],
  ['testing-tools', 'Testing Tools', 'Tools for temperature, gravity, and useful readings.'],
  ['bottling-accessories', 'Bottling Accessories', 'Tools for bottling, organizing, and finishing a batch.'],
  ['cleaning-tools', 'Cleaning Tools', 'Tools to keep the bench clean, dry, and ready.']
];

function csvValue(value = '') {
  const string = String(value ?? '');
  return /[",\n\r]/.test(string) ? `"${string.replaceAll('"', '""')}"` : string;
}

function writeCsv(filename, headers, rows) {
  const body = [headers, ...rows].map((row) => row.map(csvValue).join(',')).join('\r\n');
  writeFileSync(join(importRoot, filename), `${body}\r\n`, 'utf8');
}

function categoryTitle(handle) {
  return handle.split('-').map((word) => word.slice(0, 1).toUpperCase() + word.slice(1)).join(' ');
}

function html(parts) {
  return parts.map((part) => `<${part[0]}>${part[1]}</${part[0]}>`).join('');
}

rmSync(imageRoot, { recursive: true, force: true });
rmSync(sourceBackupRoot, { recursive: true, force: true });
mkdirSync(imageRoot, { recursive: true });
mkdirSync(sourceBackupRoot, { recursive: true });

const shopifyHeaders = [
  'Handle', 'Title', 'Body (HTML)', 'Vendor', 'Product Category', 'Type', 'Tags', 'Published',
  'Option1 Name', 'Option1 Value', 'Option2 Name', 'Option2 Value', 'Option3 Name', 'Option3 Value',
  'Variant SKU', 'Variant Grams', 'Variant Inventory Tracker', 'Variant Inventory Qty', 'Variant Inventory Policy',
  'Variant Fulfillment Service', 'Variant Price', 'Variant Compare At Price', 'Variant Requires Shipping',
  'Variant Taxable', 'Image Src', 'Image Position', 'Image Alt Text', 'SEO Title', 'SEO Description', 'Status'
];

writeCsv('products.csv', shopifyHeaders, products.map((product) => [
  product.slug,
  product.name,
  '',
  '',
  '',
  categoryTitle(product.category),
  [...new Set([product.category, ...(product.tags || [])])].join(', '),
  'FALSE',
  'Title',
  'Default Title',
  '', '', '', '',
  '',
  '',
  'shopify',
  '1000',
  'deny',
  'manual',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  '',
  'draft'
]));

writeCsv('source-product-backup.csv', [
  'source_id', 'handle', 'source_title', 'source_description', 'source_long_description', 'source_price',
  'source_compare_at_price', 'source_sku', 'source_category', 'source_subcategory', 'source_tags', 'source_material',
  'source_specs_json', 'source_rating', 'source_review_count', 'source_images_json', 'source_url', 'source',
  'featured_marker', 'best_seller_marker'
], products.map((product) => [
  product.id, product.slug, product.name, product.description, product.longDescription || '', product.price,
  product.compareAtPrice || '', product.sku || '', product.category, product.subcategory || '', (product.tags || []).join('|'),
  product.material || '', JSON.stringify(product.specs || []), product.rating || '', product.reviewCount || '',
  JSON.stringify(product.images || []), product.sourceUrl || '', product.source || '', Boolean(product.featured), Boolean(product.bestSeller)
]));

writeCsv('product-review-map.csv', [
  'handle', 'review_status', 'vendor_status', 'real_sku_status', 'variant_strategy', 'inventory_staging_qty', 'weight',
  'price_status', 'compare_at_price_status', 'image_rights_status', 'barcode_status', 'compliance_status', 'next_action'
], products.map((product) => [
  product.slug,
  'REVIEW_REQUIRED',
  'MISSING',
  'MISSING',
  'Single Default Title only: source has no verified option values; do not invent options.',
  '1000',
  '',
  'SOURCE_REFERENCE_ONLY: do not import until merchant confirms current price.',
  product.compareAtPrice ? 'SOURCE_REFERENCE_ONLY: promotion basis required.' : 'NOT_PROVIDED',
  `REVIEW_REQUIRED: source=${product.source || 'unknown'}; do not upload.`,
  'MISSING',
  'REVIEW_REQUIRED',
  'Obtain supplier authorization, vendor, SKU, barcode, final copy, price, inventory and media license before Admin draft import.'
]));

const imageRows = [];
for (const product of products) {
  for (const imagePath of product.images || []) {
    const sourceImage = join(sourceRoot, 'public', imagePath.replace(/^\//, ''));
    const outputName = `${product.slug}--${basename(imagePath)}`;
    const outputPath = join(imageRoot, outputName);
    if (existsSync(sourceImage)) cpSync(sourceImage, outputPath);
    imageRows.push([
      product.slug,
      imagePath,
      `images/${outputName}`,
      product.source || '',
      'REVIEW_REQUIRED - DO NOT UPLOAD TO SHOPIFY UNTIL IMAGE RIGHTS ARE CONFIRMED',
      existsSync(sourceImage) ? 'COPIED_FOR_REVIEW' : 'SOURCE_FILE_MISSING',
      product.name
    ]);
  }
}
writeCsv('image-map.csv', ['handle', 'source_image_path', 'review_copy_path', 'source_marker', 'rights_status', 'copy_status', 'suggested_alt_text'], imageRows);

writeCsv('collections.csv', ['Handle', 'Title', 'Description', 'Sort Order', 'Published', 'Theme template', 'Import note'], collectionDefinitions.map(([handle, title, description]) => [
  handle, title, description, 'manual', 'FALSE', 'collection', 'Create as manual collection after products have passed review.'
]));

writeCsv('collection-product-map.csv', ['collection_handle', 'product_handle', 'membership_status'], products.map((product) => [product.category, product.slug, 'PENDING_PRODUCT_AUTHORIZATION']));

writeCsv('metafield-map.csv', ['owner_type', 'namespace', 'key', 'type', 'name', 'description', 'source_field', 'status'], [
  ['PRODUCT', 'custom', 'specifications', 'multi_line_text_field', 'Specifications', 'Approved product specifications.', 'specs', 'SOURCE_VALUES_REQUIRE_REVIEW'],
  ['PRODUCT', 'custom', 'material', 'single_line_text_field', 'Material', 'Approved product material.', 'material', 'SOURCE_VALUES_REQUIRE_REVIEW'],
  ['PRODUCT', 'custom', 'dimensions', 'single_line_text_field', 'Dimensions', 'Approved dimensions.', '', 'MISSING'],
  ['PRODUCT', 'custom', 'care', 'multi_line_text_field', 'Care', 'Approved care instructions.', '', 'MISSING'],
  ['PRODUCT', 'custom', 'lead_time', 'single_line_text_field', 'Handling time', 'Confirmed dispatch time.', '', 'MISSING']
]);

const articles = [
  {
    handle: 'beginner-guide', title: "Beginner's Guide to Home Brewing", tags: 'Begin here',
    excerpt: 'Everything you need to know to start your first batch.',
    body: html([
      ['h2', '1. Gather Your Tools'], ['p', 'Before you begin, you will need a starter kit with a fermentation vessel, hydrometer, thermometer, airlock, and cleaning supplies.'],
      ['h2', '2. Sanitize Everything'], ['p', 'Cleanliness matters. Sanitize all equipment before and after use.'],
      ['h2', '3. Measure Your Ingredients'], ['p', 'Use precise measurements and a hydrometer to track sugar content and potential alcohol by volume.'],
      ['h2', '4. Ferment with Patience'], ['p', 'Transfer the mixture to a fermentation vessel, seal with an airlock, and monitor temperature regularly.'],
      ['h2', '5. Bottle and Enjoy'], ['p', 'When fermentation is complete, bottle the brew and allow it to condition.']
    ])
  },
  {
    handle: 'brewing-tips', title: 'Brewing Tips & Techniques', tags: 'Process', excerpt: 'Advanced tips to elevate your brewing game.',
    body: html([
      ['h2', 'Temperature Control is Everything'], ['p', 'Keep fermentation between 65-72°F for ales. Temperature swings can stress yeast and create off-flavors.'],
      ['h2', 'Take Gravity Readings Regularly'], ['p', 'Measure original gravity before fermentation and final gravity after.'],
      ['h2', 'Oxygenate Your Wort'], ['p', 'Aerate wort before pitching yeast so yeast can reproduce.'],
      ['h2', 'Keep a Brewing Journal'], ['p', 'Record every batch, including readings, temperatures, and tasting notes.'],
      ['h2', 'Clean Immediately'], ['p', 'Rinse and clean equipment immediately after use.'],
      ['h2', 'Patience Pays Off'], ['p', 'Give fermentation and conditioning the time they need.']
    ])
  },
  {
    handle: 'setup-ideas', title: 'Setting Up Your Brew Station', tags: 'Workspace', excerpt: 'Workspace ideas and organization tips for home brewers.',
    body: html([
      ['h2', 'Choose Your Space'], ['p', 'Use a dedicated area with stable temperature and easy cleanup access.'],
      ['h2', 'Organize Your Tools'], ['p', 'Keep frequently used tools accessible and label storage.'],
      ['h2', 'Protect Your Surfaces'], ['p', 'A work mat and drain tray can help contain spills.'],
      ['h2', 'Storage Solutions'], ['p', 'Use stackable storage and clear containers to keep equipment visible.'],
      ['h2', 'Lighting Matters'], ['p', 'Good workbench lighting helps with readings and inspection.']
    ])
  }
];
writeCsv('blog-articles-backup.csv', ['blog_handle', 'handle', 'title', 'body_html', 'excerpt_html', 'tags', 'status', 'source_path', 'feature_image_source', 'feature_image_rights_status'], articles.map((article) => [
  'journal', article.handle, article.title, article.body, `<p>${article.excerpt}</p>`, article.tags, 'DRAFT', `/learn/${article.handle === 'setup-ideas' ? 'setup-ideas' : article.handle}`, '', 'REVIEW_REQUIRED'
]));

const menus = [
  ['main-menu', '', 'Equipment', '/collections/all', 1], ['main-menu', 'Equipment', 'Starter Kits', '/collections/starter-kits', 1], ['main-menu', 'Equipment', 'Fermentation', '/collections/fermentation', 2], ['main-menu', 'Equipment', 'Testing Tools', '/collections/testing-tools', 3], ['main-menu', 'Equipment', 'Bottling Accessories', '/collections/bottling-accessories', 4], ['main-menu', 'Equipment', 'Cleaning Tools', '/collections/cleaning-tools', 5], ['main-menu', '', 'Starter Kits', '/collections/starter-kits', 2], ['main-menu', '', 'Learn', '/blogs/journal', 3], ['main-menu', '', 'Our Method', '/pages/about', 4],
  ['footer-shop', '', 'Starter Kits', '/collections/starter-kits', 1], ['footer-shop', '', 'Fermentation', '/collections/fermentation', 2], ['footer-shop', '', 'Testing Tools', '/collections/testing-tools', 3], ['footer-shop', '', 'Bottling Accessories', '/collections/bottling-accessories', 4], ['footer-shop', '', 'Cleaning Tools', '/collections/cleaning-tools', 5],
  ['footer-company', '', 'About Us', '/pages/about', 1], ['footer-company', '', 'Community', '/pages/community', 2], ['footer-company', '', 'Learn', '/blogs/journal', 3], ['footer-company', '', 'Contact', '/pages/contact', 4],
  ['footer-support', '', 'FAQ', '/pages/faq', 1], ['footer-support', '', 'Shipping Policy', '[Shopify policy URL after legal approval]', 2], ['footer-support', '', 'Return Policy', '/pages/returns', 3], ['footer-support', '', 'Refund Policy', '[Shopify policy URL after legal approval]', 4], ['footer-support', '', 'Privacy Policy', '[Shopify policy URL after legal approval]', 5], ['footer-support', '', 'Cookie Policy', '/pages/cookie', 6], ['footer-support', '', 'Terms of Service', '[Shopify policy URL after legal approval]', 7], ['footer-support', '', 'Accessibility', '/pages/accessibility', 8]
];
writeCsv('menus.csv', ['menu_handle', 'parent_title', 'title', 'destination', 'position', 'status'], menus.map((row) => [...row, 'CREATE_IN_SHOPIFY_NAVIGATION_AFTER_TARGETS_EXIST']));

const staticRedirects = [
  ['/shop', '/collections/all'], ['/shop/starter-kits', '/collections/starter-kits'], ['/shop/fermentation', '/collections/fermentation'], ['/shop/testing-tools', '/collections/testing-tools'], ['/shop/bottling-accessories', '/collections/bottling-accessories'], ['/shop/cleaning-tools', '/collections/cleaning-tools'],
  ['/learn', '/blogs/journal'], ['/learn/beginner-guide', '/blogs/journal/beginner-guide'], ['/learn/brewing-tips', '/blogs/journal/brewing-tips'], ['/learn/setup-ideas', '/blogs/journal/setup-ideas'], ['/about', '/pages/about'], ['/community', '/pages/community'], ['/contact', '/pages/contact'], ['/policies', '/pages/policies'], ['/policies/shipping', '/pages/shipping'], ['/policies/returns', '/pages/returns'], ['/policies/refund', '/pages/refund'], ['/policies/privacy', '/pages/privacy'], ['/policies/cookie', '/pages/cookie'], ['/policies/terms', '/pages/terms'], ['/policies/accessibility', '/pages/accessibility'], ['/policies/faq', '/pages/faq']
];
writeCsv('redirects.csv', ['old_path', 'new_path', 'status'], [
  ...staticRedirects.map(([from, to]) => [from, to, 'PENDING_DOMAIN_AND_TARGET_VERIFY']),
  ...products.map((product) => [`/product/${product.slug}`, `/products/${product.slug}`, 'PENDING_PRODUCT_APPROVAL'])
]);

const pageManifest = [
  ['about', 'About', '/about', 'page', 'DRAFT_PAGE'], ['community', 'Community', '/community', 'page', 'DRAFT_PAGE'], ['contact', 'Contact', '/contact', 'page.contact', 'DRAFT_PAGE'],
  ['shipping', 'Shipping Policy', '/policies/shipping', 'page', 'LEGAL_REVIEW_REQUIRED'], ['returns', 'Return & Exchange Policy', '/policies/returns', 'page', 'LEGAL_REVIEW_REQUIRED'], ['refund', 'Refund Policy', '/policies/refund', 'page', 'LEGAL_REVIEW_REQUIRED'], ['privacy', 'Privacy Policy', '/policies/privacy', 'page', 'LEGAL_REVIEW_REQUIRED'], ['cookie', 'Cookie Policy', '/policies/cookie', 'page', 'LEGAL_REVIEW_REQUIRED'], ['terms', 'Terms of Service', '/policies/terms', 'page', 'LEGAL_REVIEW_REQUIRED'], ['accessibility', 'Accessibility Statement', '/policies/accessibility', 'page', 'LEGAL_REVIEW_REQUIRED'], ['faq', 'FAQ', '/policies/faq', 'page', 'LEGAL_REVIEW_REQUIRED']
];
writeCsv('source-page-manifest.csv', ['handle', 'title', 'source_path', 'theme_template', 'status'], pageManifest);

cpSync(join(sourceRoot, 'src', 'app'), join(sourceBackupRoot, 'app'), { recursive: true });
writeFileSync(join(sourceBackupRoot, 'README.md'), [
  '# Source page backup', '',
  'This folder is a read-only copy of the source Next.js app route files captured during migration.',
  'Use `source-page-manifest.csv` to create Shopify Pages as drafts and to choose the `page.contact` template for Contact.',
  'Policy source text is preserved for legal review. It has not been published or copied to Shopify Policies.'
].join('\n'), 'utf8');

writeFileSync(join(importRoot, 'README-import-order.md'), [
  '# Draft import order', '',
  '1. Complete `product-review-map.csv` for every record. Replace all blank Vendor, SKU, price, barcode, product copy, media rights, inventory and compliance fields with confirmed data.',
  '2. In `products.csv`, replace the staging fields before upload. The file deliberately contains `Status=draft`, a single `Default Title` variant, inventory 1000, blank weight, and no image URLs.',
  '3. Create the five Collections using `collections.csv`; then apply `collection-product-map.csv` only to approved products.',
  '4. Create product metafield definitions from `metafield-map.csv` and populate only confirmed values.',
  '5. Create Blog `journal` and import the three articles from `blog-articles-backup.csv` as drafts after editorial and image-rights review.',
  '6. Create Pages as drafts from `source-page-manifest.csv`. Send every policy source text through legal and operations review before putting it in Shopify Policies or publishing a Page.',
  '7. Build menus from `menus.csv`, configure Search & Discovery, then import verified redirects from `redirects.csv` after checking the final domain and object handles.',
  '8. Do not upload `image-map.csv` review copies until image rights are confirmed. The map is a quarantine record, not a Shopify media import list.'
].join('\n'), 'utf8');

console.log(JSON.stringify({ products: products.length, images: imageRows.length, collections: collectionDefinitions.length, articles: articles.length, pages: pageManifest.length }, null, 2));
