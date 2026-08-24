# BrewCraft Lab Homepage Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the current homepage with the approved Batch Ledger experience while preserving catalog data, routes, cart behavior, footer payment marks, and the rest of the site.

**Architecture:** Keep `src/app/page.tsx` as a server component that supplies best-seller data. Implement the homepage as focused presentation components in `src/components/home`, with client boundaries only where motion, cart actions, or form state are required. Reuse existing `Product`, `Category`, Zustand cart, and local image sources; do not add routes or backend claims.

**Tech Stack:** Next.js 16 App Router, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Lucide React, Zustand, Node test runner.

---

## File Map

- Create `scripts/homepage-contract.test.mjs`: source-level regression contract for page composition, valid routes, and forbidden customer-facing language.
- Create `src/components/home/BatchNotes.tsx`: editorial links to the three existing Learn routes.
- Modify `src/app/page.tsx`: approved homepage composition.
- Modify `src/app/globals.css`: page-scoped Batch Ledger tokens and selection/focus helpers.
- Modify `src/components/layout/Header.tsx`: coherent editorial navigation and real icon-library controls.
- Modify `src/components/home/HeroSection.tsx`: Batch Ledger hero using a real local product image.
- Modify `src/components/home/CategoryGrid.tsx`: process-led shopping stages.
- Modify `src/components/home/BestSellers.tsx`: three-product editorial rail with existing quick-add behavior.
- Modify `src/components/home/BrandStory.tsx`: BrewCraft Method authority section.
- Modify `src/components/home/Newsletter.tsx`: honest, compact batch-list form feedback.
- Leave `src/components/home/ProcessTimeline.tsx` intact but remove it from homepage composition.

No commit is planned because the repository baseline is currently untracked; staging all project files would risk capturing unrelated user work.

### Task 1: Establish the homepage contract

**Files:**
- Create: `scripts/homepage-contract.test.mjs`

- [ ] **Step 1: Write the failing contract test**

```js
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
  const source = await Promise.all([
    "src/components/home/HeroSection.tsx",
    "src/components/home/CategoryGrid.tsx",
    "src/components/home/BrandStory.tsx",
    "src/components/home/BatchNotes.tsx",
  ].map(read)).then((files) => files.join("\n"));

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
  const source = await Promise.all([
    "src/components/home/HeroSection.tsx",
    "src/components/home/CategoryGrid.tsx",
    "src/components/home/BestSellers.tsx",
    "src/components/home/BrandStory.tsx",
    "src/components/home/BatchNotes.tsx",
    "src/components/home/Newsletter.tsx",
  ].map(read)).then((files) => files.join("\n").toLowerCase());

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
```

- [ ] **Step 2: Run the contract and confirm it fails**

Run: `node --test scripts/homepage-contract.test.mjs`  
Expected: FAIL because `BatchNotes.tsx` does not exist and `ProcessTimeline` remains in `page.tsx`.

### Task 2: Add the page-scoped visual foundation

**Files:**
- Modify: `src/app/globals.css`

- [ ] **Step 1: Add Batch Ledger variables and reusable focus treatment**

```css
.home-batch-ledger {
  --batch-paper: #f3eee3;
  --batch-paper-shadow: #d8d3c7;
  --batch-ink: #172b31;
  --batch-deep: #16363c;
  --batch-copper: #a9472b;
  --batch-copy: #465a5e;
  --batch-light: #f4eddf;
  background: var(--batch-paper);
  color: var(--batch-ink);
}

.home-batch-ledger :is(a, button, input):focus-visible {
  outline: 3px solid var(--batch-copper);
  outline-offset: 3px;
}
```

- [ ] **Step 2: Run lint**

Run: `npm run lint`  
Expected: PASS with no CSS parsing errors.

### Task 3: Rebuild the global header treatment

**Files:**
- Modify: `src/components/layout/Header.tsx`

- [ ] **Step 1: Replace the gradient badge and generic nav labels**

Use the existing state and search/cart functions. Render a text wordmark and the following desktop hierarchy:

```tsx
<Link href="/" className="group leading-none">
  <span className="font-serif text-[22px] tracking-[-0.03em]">BrewCraft</span>
  <span className="ml-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A9472B]">Lab</span>
</Link>

<nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
  <Link href="/shop">Equipment</Link>
  <Link href="/shop/starter-kits">Starter Kits</Link>
  <Link href="/learn">Learn</Link>
  <Link href="/about">Our Method</Link>
</nav>
```

Retain the Shop/category dropdown, search submit behavior, account link, persisted cart count, mobile menu, pathname close behavior, and `lucide-react` icons. Replace the inline chevron SVG with `ChevronDown`.

- [ ] **Step 2: Verify header types and lint**

Run: `npm run lint -- src/components/layout/Header.tsx`  
Expected: PASS.

### Task 4: Build the Batch Ledger hero and process navigation

**Files:**
- Modify: `src/components/home/HeroSection.tsx`
- Modify: `src/components/home/CategoryGrid.tsx`

- [ ] **Step 1: Replace the hero**

The hero must render:

```tsx
<section aria-labelledby="home-hero-title" className="bg-[#F3EEE3] text-[#172B31]">
  <p>Batch log · No. 001</p>
  <h1 id="home-hero-title">
    Make something <em>worth sharing.</em>
  </h1>
  <p>
    Dependable tools, honest specifications, and clear guidance for brewers
    who care about every decision from setup to pour.
  </p>
  <Link href="/shop/starter-kits">Build your setup</Link>
  <Link href="/shop">Shop equipment</Link>
  <img
    src="/images/products/5df9a1b5.jpg"
    alt="Stainless steel fermentation vessel"
  />
  <Link href="/shop/fermentation">Explore fermentation equipment</Link>
</section>
```

Use an asymmetrical desktop split, stacked mobile order, square borders, a dark specification plate, and short Framer Motion entrances. Do not use gradients, shimmer, floating animation, or unsupported product specifications.

- [ ] **Step 2: Replace the category grid with brewing-stage navigation**

Define the four-stage mapping exactly:

```tsx
const stages = [
  { number: "01", label: "Prepare", href: "/shop/starter-kits", image: "/images/products/86afde85.jpg" },
  { number: "02", label: "Measure", href: "/shop/testing-tools", image: "/images/products/3d80aca2.jpg" },
  { number: "03", label: "Ferment", href: "/shop/fermentation", image: "/images/products/5df9a1b5.jpg" },
  { number: "04", label: "Package", href: "/shop/bottling-accessories", image: "/images/products/real-ae642646.jpg" },
];
```

Add a separate, visible `/shop/cleaning-tools` link below the stage grid so all five catalog categories remain reachable.

- [ ] **Step 3: Run lint**

Run: `npm run lint -- src/components/home/HeroSection.tsx src/components/home/CategoryGrid.tsx`  
Expected: PASS.

### Task 5: Rebuild the core product rail

**Files:**
- Modify: `src/components/home/BestSellers.tsx`

- [ ] **Step 1: Render three real products with quick add**

Use `products.slice(0, 3)`. Each card must use:

```tsx
<Link href={`/product/${product.slug}`}>
  <img src={product.images[0]} alt={product.name} />
</Link>
<p>{product.category.replaceAll("-", " ")}</p>
<Link href={`/product/${product.slug}`}>{product.name}</Link>
<span>${product.price.toFixed(2)}</span>
<span>{product.rating.toFixed(1)} · {product.reviewCount} reviews</span>
<button
  type="button"
  aria-label={`Add ${product.name} to cart`}
  onClick={() => addItem(product, 1)}
>
  Add
</button>
```

Use neutral paper image wells, editorial rules, no invented badges, and a responsive three-column/stack layout.

- [ ] **Step 2: Run lint**

Run: `npm run lint -- src/components/home/BestSellers.tsx`  
Expected: PASS.

### Task 6: Add authority and learning sections

**Files:**
- Modify: `src/components/home/BrandStory.tsx`
- Create: `src/components/home/BatchNotes.tsx`

- [ ] **Step 1: Replace BrandStory with the BrewCraft Method**

Use a deep blue-green split section, a local fermentation product image, three defensible principles, and `/about`:

```tsx
const principles = [
  ["01", "Choose by the decision", "Every tool should make a brewing choice clearer."],
  ["02", "Read the useful details", "Capacity, material, and use case stay visible."],
  ["03", "Improve the next batch", "A repeatable process matters more than more gear."],
];
```

Do not use “tested by home brewers” or other unsupported claims.

- [ ] **Step 2: Create BatchNotes**

```tsx
const notes = [
  {
    eyebrow: "Begin here · 8 min",
    title: "Your first small-batch setup, without the guesswork.",
    href: "/learn/beginner-guide",
  },
  {
    eyebrow: "Process · 6 min",
    title: "Better readings, cleaner decisions.",
    href: "/learn/brewing-tips",
  },
  {
    eyebrow: "Workspace · 5 min",
    title: "Build a brewing bench that stays usable.",
    href: "/learn/setup-ideas",
  },
];
```

Render the first story with stronger grid span on desktop while preserving source order and readable mobile stacking.

- [ ] **Step 3: Run lint**

Run: `npm run lint -- src/components/home/BrandStory.tsx src/components/home/BatchNotes.tsx`  
Expected: PASS.

### Task 7: Finish conversion and page composition

**Files:**
- Modify: `src/components/home/Newsletter.tsx`
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Add truthful form feedback**

Use local state and render only a UI acknowledgement:

```tsx
const [submitted, setSubmitted] = useState(false);

function handleSubmit(event: FormEvent<HTMLFormElement>) {
  event.preventDefault();
  setSubmitted(true);
}
```

After submit, show `Thanks — your address is ready to be connected to the batch list.` This describes the UI state without claiming that an email service enrolled the visitor.

- [ ] **Step 2: Replace homepage composition**

```tsx
export default function Home() {
  const bestSellers = getBestSellers();

  return (
    <main className="home-batch-ledger">
      <HeroSection />
      <CategoryGrid />
      <BestSellers products={bestSellers} />
      <BrandStory />
      <BatchNotes />
      <Newsletter />
    </main>
  );
}
```

Remove the `ProcessTimeline` import and add `BatchNotes`.

- [ ] **Step 3: Run the contract**

Run: `node --test scripts/homepage-contract.test.mjs`  
Expected: 3 tests pass.

### Task 8: Full verification and visual handoff

**Files:**
- Verify: all modified files

- [ ] **Step 1: Scan the rendered-source files for forbidden language**

Run:

```powershell
rg -ni "demo|coming soon|not active|under construction|launching soon" src/components/home src/app/page.tsx
```

Expected: no matches.

- [ ] **Step 2: Run scoped lint**

Run:

```powershell
npx eslint src/app/page.tsx src/app/globals.css src/components/layout/Header.tsx src/components/home/HeroSection.tsx src/components/home/CategoryGrid.tsx src/components/home/BestSellers.tsx src/components/home/BrandStory.tsx src/components/home/BatchNotes.tsx src/components/home/Newsletter.tsx
```

Expected: no new errors in the redesigned homepage files. The repository-wide lint command has 112 pre-existing errors in scraper scripts and unrelated routes, recorded before implementation.

- [ ] **Step 3: Run production build**

Run: `npm run build`  
Expected: Next.js production build completes with all existing static routes and no TypeScript errors.

- [ ] **Step 4: Verify local runtime**

Run:

```powershell
curl.exe --max-time 10 -s -o NUL -w "%{http_code}" http://localhost:3000/
```

Expected: `200`.

- [ ] **Step 5: Hand off the local preview**

Return `http://localhost:3000` as the first item in the Codex Desktop response. Report the contract, lint, and build results; call out any visual checks that still require the user’s browser rather than claiming they were completed.

## Self-Review

- Spec coverage: navigation, hero, process-stage shopping, three-product rail, brand method, learning cards, newsletter, local images, mobile/accessibility constraints, forbidden copy, footer payment continuity, and build verification all map to tasks.
- Placeholder scan: no incomplete implementation markers are present.
- Type consistency: `Product`, `getBestSellers`, `useCartStore.addItem`, and route names match current source.
- Scope: no new routes, backend integration, catalog mutation, or unrelated page redesign.
