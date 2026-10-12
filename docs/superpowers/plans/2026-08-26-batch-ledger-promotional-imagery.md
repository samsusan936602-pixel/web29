# Batch Ledger Promotional Imagery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the homepage's generic product-led Hero visual with the selected Batch Ledger campaign image and add a coherent, non-product BrewCraft Method image without touching authentic catalog photography.

**Architecture:** Store generated raster assets under `public/images/brand/` before referencing them. Convert the Hero from split product-media treatment to a full-bleed campaign field with accessible content layered over the selected image, while preserving the existing CTA destinations and links. Replace only the BrandStory editorial media panel; all catalog and category images remain data-driven and unchanged.

**Tech Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Node test runner, built-in Image Gen.

---

## File Map

- Create: `public/images/brand/hero-batch-ledger-workshop-v1.png` — selected, non-product Hero campaign image.
- Create: `public/images/brand/method-batch-ledger-workbench-v1.png` — non-product campaign image for BrewCraft Method.
- Create: `scripts/promotional-imagery-contract.test.mjs` — checks asset existence, correct component paths, active route preservation, and catalog-photo separation.
- Modify: `src/components/home/HeroSection.tsx` — full-bleed selected Hero campaign treatment.
- Modify: `src/components/home/BrandStory.tsx` — same-family method still-life media.
- Verify: `src/components/home/BestSellers.tsx` and `src/components/home/CategoryGrid.tsx` remain catalog-image consumers.

The repository has no committed baseline and all files are untracked; do not create a partial initial commit.

### Task 1: Add an imagery contract

**Files:**
- Create: `scripts/promotional-imagery-contract.test.mjs`

- [ ] **Step 1: Write the failing asset and source contract**

```js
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
```

- [ ] **Step 2: Run the contract and confirm it fails before the assets and component paths exist**

Run: `node --test scripts/promotional-imagery-contract.test.mjs`  
Expected: FAIL because `public/images/brand/` assets and campaign references are absent.

### Task 2: Produce and persist the two campaign assets

**Files:**
- Create: `public/images/brand/hero-batch-ledger-workshop-v1.png`
- Create: `public/images/brand/method-batch-ledger-workbench-v1.png`

- [ ] **Step 1: Copy the selected first Hero candidate without overwriting its source**

Run:

```powershell
New-Item -ItemType Directory -Force -Path "public/images/brand" | Out-Null
Copy-Item -LiteralPath "C:\Users\app\.codex\generated_images\019fb6f3-2a0f-71f2-a65f-19cf45d95a9d\exec-d49ced39-1e8e-4c59-bab1-0a98e6d2788d.png" -Destination "public/images/brand/hero-batch-ledger-workshop-v1.png"
```

- [ ] **Step 2: Generate one matching vertical-friendly Method still life**

Use the built-in Image Gen tool with this art direction:

```text
Use case: photorealistic-natural
Asset type: BrewCraft Method section supporting image
Scene: a quiet editorial still life on a walnut workshop bench, cream blank batch notebook, generic measuring glassware, copper pipe detail, blue-green shadow.
Composition: 4:5 vertical-friendly, clear visual center, no specific product hero.
Constraints: no people, logo, text, labels, packaging, price, alcohol bottles or glasses, identifiable sellable product, watermark, or stock-photo styling.
```

Copy the selected result to `public/images/brand/method-batch-ledger-workbench-v1.png` without deleting the Image Gen source.

- [ ] **Step 3: Check the persisted dimensions and file size**

Run:

```powershell
Add-Type -AssemblyName System.Drawing
Get-ChildItem "public/images/brand/*.png" | ForEach-Object {
  $image = [System.Drawing.Image]::FromFile($_.FullName)
  [PSCustomObject]@{ Name = $_.Name; Width = $image.Width; Height = $image.Height; Bytes = $_.Length }
  $image.Dispose()
}
```

Expected: both files exist, have nonzero dimensions, and are suitable for their intended landscape/portrait crops.

### Task 3: Apply the Hero campaign treatment

**Files:**
- Modify: `src/components/home/HeroSection.tsx`

- [ ] **Step 1: Replace product media with the selected full-bleed campaign image**

Use the campaign source and a responsive focal crop:

```tsx
<img
  src="/images/brand/hero-batch-ledger-workshop-v1.png"
  alt="Home brewer recording a batch in a workshop"
  className="absolute inset-0 h-full w-full object-cover object-[72%_center] sm:object-[68%_center]"
/>
```

Retain the existing Hero heading, CTA destinations, collection links, and motion. Render the copy in an accessible left-side `bg-[#10262C]/85` surface on desktop and a solid `bg-[#16363C]` content block on small screens. Replace the product-specific capacity/material display with a factual brand annotation:

```tsx
<p className="font-mono text-[9px] font-bold uppercase tracking-[0.16em] text-[#E4A087]">
  The Batch Ledger
</p>
<h2 className="mt-3 font-serif text-2xl leading-tight">Good tools. Clear notes. Better batches.</h2>
<p className="mt-4 text-sm leading-6 text-[#C2CECA]">
  A considered workbench for the next small-batch experiment.
</p>
```

- [ ] **Step 2: Verify the Hero file stays free of catalog image paths**

Run: `rg -n "images/products|hero-batch-ledger-workshop-v1" src/components/home/HeroSection.tsx`  
Expected: only `hero-batch-ledger-workshop-v1.png` appears.

### Task 4: Apply the matching Method artwork

**Files:**
- Modify: `src/components/home/BrandStory.tsx`

- [ ] **Step 1: Replace only the Method image source and alternative text**

```tsx
<img
  src="/images/brand/method-batch-ledger-workbench-v1.png"
  alt="Batch notebook and measuring glassware on a home-brewing workbench"
  className="absolute inset-0 z-10 h-full w-full object-cover object-center"
/>
```

Keep the three Method principles, About route, text block, and existing stats panel unchanged.

- [ ] **Step 2: Run source contract**

Run: `node --test scripts/promotional-imagery-contract.test.mjs`  
Expected: 3 passing tests.

### Task 5: Verify build and rendered homepage

**Files:**
- Verify: all files above

- [ ] **Step 1: Run scoped lint**

Run:

```powershell
npx eslint src/components/home/HeroSection.tsx src/components/home/BrandStory.tsx
```

Expected: exit code 0.

- [ ] **Step 2: Run the production build**

Run: `npm run build`  
Expected: exit code 0 with all static routes building.

- [ ] **Step 3: Run local development preview and inspect both image responses**

Run:

```powershell
curl.exe --noproxy "*" --max-time 20 -sS -o NUL -w "%{http_code}" http://127.0.0.1:3000/
curl.exe --noproxy "*" --max-time 20 -sS -o NUL -w "%{http_code}" http://127.0.0.1:3000/images/brand/hero-batch-ledger-workshop-v1.png
curl.exe --noproxy "*" --max-time 20 -sS -o NUL -w "%{http_code}" http://127.0.0.1:3000/images/brand/method-batch-ledger-workbench-v1.png
```

Expected: `200` for the homepage and both images.

- [ ] **Step 4: Capture the same desktop view as the selected Hero target and complete Product Design QA**

Open the selected Hero source and the local homepage at desktop width using the in-app browser. Save the comparison to `design-qa.md` with `final result: passed` only if the Hero image crop, copy contrast, overlay placement, and Method image framing match the specification. If the browser cannot capture either view, record `final result: blocked` with the exact unavailable surface.

## Self-Review

- The plan preserves authentic catalog media by restricting generated imagery to two brand/editorial slots.
- It covers asset persistence before code references, desktop/mobile crop behavior, accessible alt text, route preservation, test coverage, build verification, image response checks, and design QA.
- It uses stable asset paths consistently across source, test, and verification steps.
