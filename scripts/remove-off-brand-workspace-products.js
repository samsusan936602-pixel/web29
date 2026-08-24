const fs = require("node:fs");

const dataPath = "src/lib/data/scraped-products.json";
const products = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const retainedProducts = products.filter(
  (product) => product.category !== "brewing-workspace"
);
const removedCount = products.length - retainedProducts.length;

if (removedCount === 0) {
  throw new Error("No Brewing Workspace products were found to remove.");
}

fs.writeFileSync(dataPath, `${JSON.stringify(retainedProducts, null, 2)}\n`);
console.log(`Removed ${removedCount} off-brand Brewing Workspace products.`);
