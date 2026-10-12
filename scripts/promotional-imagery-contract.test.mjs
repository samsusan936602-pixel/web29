import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const asset = (path) => access(new URL(`../${path}`, import.meta.url));

test("promotional imagery exists before homepage components reference it", async () => {
  await asset("public/images/brand/hero-batch-ledger-workshop-v1.png");
  await asset("public/images/brand/method-batch-ledger-workbench-v1.png");
});

test("Hero uses the selected campaign image and preserves active shopping routes", async () => {
  const hero = await read("src/components/home/HeroSection.tsx");

  assert.match(hero, /hero-batch-ledger-workshop-v1\.png/);
  assert.match(hero, /\/shop\/starter-kits/);
  assert.match(hero, /\/shop/);
  assert.match(hero, /\/shop\/fermentation/);
  assert.doesNotMatch(hero, /5df9a1b5\.jpg/);
});

test("Method image is promotional while catalog areas retain real product sources", async () => {
  const [method, sellers, stages] = await Promise.all([
    read("src/components/home/BrandStory.tsx"),
    read("src/components/home/BestSellers.tsx"),
    read("src/components/home/CategoryGrid.tsx"),
  ]);

  assert.match(method, /method-batch-ledger-workbench-v1\.png/);
  assert.match(sellers, /product\.images\[0\]/);
  assert.match(stages, /\/images\/products\//);
});
