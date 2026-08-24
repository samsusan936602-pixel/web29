import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("homepage uses the approved Batch Ledger composition", async () => {
  const page = await read("src/app/page.tsx");

  for (const component of [
    "HeroSection",
    "CategoryGrid",
    "BestSellers",
    "BrandStory",
    "BatchNotes",
    "Newsletter",
  ]) {
    assert.match(page, new RegExp(component));
  }

  assert.doesNotMatch(page, /ProcessTimeline/);
});

test("homepage components link only to existing approved destinations", async () => {
  const source = await Promise.all(
    [
      "src/components/home/HeroSection.tsx",
      "src/components/home/CategoryGrid.tsx",
      "src/components/home/BrandStory.tsx",
      "src/components/home/BatchNotes.tsx",
    ].map(read)
  ).then((files) => files.join("\n"));

  for (const route of [
    "/shop",
    "/shop/starter-kits",
    "/shop/testing-tools",
    "/shop/fermentation",
    "/shop/bottling-accessories",
    "/shop/cleaning-tools",
    "/learn/beginner-guide",
    "/learn/brewing-tips",
    "/learn/setup-ideas",
    "/about",
  ]) {
    assert.ok(source.includes(route), `missing route: ${route}`);
  }
});

test("customer-facing homepage copy has no pre-launch language", async () => {
  const source = await Promise.all(
    [
      "src/components/home/HeroSection.tsx",
      "src/components/home/CategoryGrid.tsx",
      "src/components/home/BestSellers.tsx",
      "src/components/home/BrandStory.tsx",
      "src/components/home/BatchNotes.tsx",
      "src/components/home/Newsletter.tsx",
    ].map(read)
  ).then((files) => files.join("\n").toLowerCase());

  for (const phrase of [
    "demo",
    "coming soon",
    "not active",
    "under construction",
    "launching soon",
  ]) {
    assert.equal(source.includes(phrase), false, `forbidden phrase: ${phrase}`);
  }
});
