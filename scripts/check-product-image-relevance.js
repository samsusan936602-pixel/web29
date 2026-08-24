const assert = require("node:assert/strict");
const fs = require("node:fs");

const products = JSON.parse(
  fs.readFileSync("src/lib/data/scraped-products.json", "utf8")
);

const checks = [
  {
    slug: "complete-home-brewing-starter-kit",
    disallowedImage: "/images/products/44eb8cd8.jpg",
    message: "Complete Home Brewing Starter Kit must not use the unrelated bookshelf image",
  },
  {
    slug: "glass-graduated-cylinder-250ml",
    disallowedImage: "/images/products/36dfc867.jpg",
    message: "Glass Graduated Cylinder must not use the unrelated children drawing image",
  },
  {
    slug: "crown-bottle-capper-tool",
    disallowedImage: "/images/products/fcbf38ef.jpg",
    message: "Crown Bottle Capper Tool must not use the unrelated wine-glass image",
  },
  {
    slug: "bottle-cleaning-brush-set-5-pack",
    disallowedImage: "/images/products/b84d0cac.jpg",
    message: "Bottle Cleaning Brush Set must not use the unrelated window-cleaning image",
  },
];

for (const { slug, disallowedImage, message } of checks) {
  const product = products.find((candidate) => candidate.slug === slug);
  assert.ok(product, `${slug} must exist`);
  assert.notEqual(product.images[0], disallowedImage, message);
}

const removedCategory = "brewing-workspace";
assert.equal(
  products.some((product) => product.category === removedCategory),
  false,
  "Off-brand coffee products must not remain in the catalog"
);

for (const file of [
  "src/lib/data/categories.ts",
  "src/components/home/CategoryGrid.tsx",
  "src/components/layout/Header.tsx",
  "src/components/layout/Footer.tsx",
  "src/app/learn/setup-ideas/page.tsx",
  "public/sitemap.xml",
]) {
  assert.equal(
    fs.readFileSync(file, "utf8").includes(removedCategory),
    false,
    `${file} must not expose the removed category`
  );
}

const sourcedProducts = [
  "three-piece-fermentation-airlock",
  "graduated-hydrometer-test-cylinder-250ml",
  "combination-spring-bottle-filler-wand",
  "fermtech-spring-bottle-filler-with-tubing",
  "craft-a-brew-carboy-cleaning-brush",
];

assert.equal(products.length, 100, "Catalog must contain 100 verified products");
for (const slug of sourcedProducts) {
  const product = products.find((candidate) => candidate.slug === slug);
  assert.ok(product, `${slug} must be present in the catalog`);
  assert.ok(product.images[0].startsWith("/images/products/sourced-"), `${slug} must use a localized product image`);
  assert.ok(
    fs.existsSync(`public${product.images[0]}`),
    `${slug} primary image must exist locally`
  );
}

const skuCodeByCategory = {
  "starter-kits": "ST",
  fermentation: "FE",
  "testing-tools": "TE",
  "bottling-accessories": "BO",
  "cleaning-tools": "CL",
};

assert.equal(new Set(products.map((product) => product.id)).size, products.length, "Product IDs must be unique");
assert.equal(new Set(products.map((product) => product.slug)).size, products.length, "Product URLs must be unique");
assert.equal(new Set(products.map((product) => product.name)).size, products.length, "Product names must be unique");
assert.equal(new Set(products.map((product) => product.sku)).size, products.length, "Product SKUs must be unique");

for (const product of products) {
  const expectedCode = skuCodeByCategory[product.category];
  assert.ok(expectedCode, `${product.slug} must use a supported category`);
  assert.match(
    product.sku,
    new RegExp(`^BCL-${expectedCode}-\\d{3}$`),
    `${product.slug} must use the ${expectedCode} SKU prefix for ${product.category}`
  );
}

const steelDualLeverCapper = products.find(
  (product) => product.id === "scraped-bottling-accessories-002-alt-87"
);
assert.ok(steelDualLeverCapper, "Steel dual-lever capper must exist");
assert.equal(
  steelDualLeverCapper.slug,
  "steel-dual-lever-bottle-capper-with-150-crown-caps",
  "The steel dual-lever capper must use an image-accurate URL"
);
assert.equal(
  steelDualLeverCapper.name,
  "Steel Dual-Lever Bottle Capper with 150 Crown Caps",
  "The steel dual-lever capper must use an image-accurate product name"
);
assert.doesNotMatch(
  `${steelDualLeverCapper.name} ${steelDualLeverCapper.description} ${steelDualLeverCapper.longDescription}`,
  /bench/i,
  "The handheld dual-lever capper must not be described as a bench capper"
);

const categoryProductImages = {
  "starter-kits": "/images/products/86afde85.jpg",
  fermentation: "/images/products/5df9a1b5.jpg",
  "testing-tools": "/images/products/3d80aca2.jpg",
  "bottling-accessories": "/images/products/real-ae642646.jpg",
  "cleaning-tools": "/images/products/59583c6a.jpg",
};
const categorySource = fs.readFileSync("src/lib/data/categories.ts", "utf8");
const fallbackSource = fs.readFileSync("scripts/fix-all-fallbacks.js", "utf8");
for (const [slug, image] of Object.entries(categoryProductImages)) {
  assert.equal(categorySource.includes(image), true, `${slug} must use a real product image`);
  assert.equal(fallbackSource.includes(image), true, `${slug} fallback must use a real product image`);
}

const categoryGridSource = fs.readFileSync("src/components/home/CategoryGrid.tsx", "utf8");
assert.equal(
  categoryGridSource.includes("object-cover"),
  false,
  "Category product images must be shown in full instead of cropped"
);
assert.equal(
  (categoryGridSource.match(/object-contain/g) || []).length,
  2,
  "Both category card layouts must preserve the full product image"
);
for (const image of [
  categoryProductImages["starter-kits"],
  categoryProductImages.fermentation,
  categoryProductImages["testing-tools"],
]) {
  assert.equal(categoryGridSource.includes(image), true, `Featured category must use ${image}`);
}

for (const unrelatedImage of [
  "/images/hero/hero-starter-kits.jpg",
  "/images/hero/hero-fermentation.jpg",
  "/images/hero/hero-workspace.jpg",
  "/images/hero/hero-bottling.jpg",
  "/images/hero/hero-cleaning.jpg",
  "/images/hero/2597470c.jpg",
]) {
  assert.equal(categorySource.includes(unrelatedImage), false, `Categories must not use ${unrelatedImage}`);
  assert.equal(categoryGridSource.includes(unrelatedImage), false, `Category grid must not use ${unrelatedImage}`);
}

assert.equal(
  fs.readFileSync("scripts/fix-hero-images.js", "utf8").includes("hero-cleaning.jpg"),
  false,
  "The hero downloader must not restore the unrelated window-cleaning photo"
);

console.log("Product image relevance check passed.");
