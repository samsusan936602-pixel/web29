# BrewCraft Lab Homepage Redesign — Design Specification

**Date:** 2026-07-31  
**Selected direction:** A — Batch Ledger  
**Scope:** Complete homepage redesign; retain the existing catalog, routes, cart behavior, and local product assets.

## 1. Outcome

The homepage will stop behaving like a generic product grid with a decorative hero. It will become a guided home-brewing storefront that helps a visitor understand:

1. what BrewCraft Lab stands for;
2. where they are in the brewing process;
3. which equipment belongs to that stage;
4. why the featured products are credible;
5. where to learn enough to make a confident purchase.

The intended brand mix is **American workshop 65% + precision laboratory 35%**: warm, practical, independent, and technically serious without feeling clinical or inaccessible.

## 2. Experience Principles

- **Organize around the batch, not the catalog.** Visitors navigate by brewing stage before browsing product taxonomy.
- **Make specifications editorial.** Capacity, material, use case, and process stage become visible storytelling elements rather than buried details.
- **Use contrast intentionally.** Warm paper surfaces carry guidance and shopping; dark blue-green sections carry authority and brand storytelling; oxidized copper is reserved for actions and important annotations.
- **Teach without slowing purchase.** Every educational block has a direct route to relevant products.
- **Avoid storefront clichés.** No generic gradient hero, floating badges, oversized rounded cards, fake urgency, empty lifestyle slogans, or staging/launch/demo language.

## 3. Homepage Journey

### 3.1 Navigation

The global header remains functional but is visually aligned to the redesign:

- BrewCraft Lab wordmark at left;
- primary links grouped as Equipment, Starter Kits, Learn, and Our Method;
- search, account, and cart remain available;
- a restrained utility line may communicate shipping or support only if the statement is true;
- mobile navigation keeps all existing destinations and cart access.

### 3.2 Hero — “Batch Ledger”

Two-column editorial composition:

- left: batch log annotation, large serif brand promise, one sentence of practical proof, primary and secondary actions;
- right: a real locally hosted stainless fermentation product image;
- an attached specification panel identifies the product category, material, capacity/use case, and links to the product or category;
- headline direction: **“Make something worth sharing.”**
- primary CTA: **“Build your setup”** → Starter Kits;
- secondary CTA: **“Shop equipment”** → Shop.

The hero should feel like the opening spread of a maker’s field manual, not a campaign banner.

### 3.3 Shop by Brewing Stage

Four equal process modules:

1. Prepare — starter kits and setup tools;
2. Measure — testing tools;
3. Ferment — fermentation equipment;
4. Package — bottling accessories and cleaning support.

Each module includes a sequence number, plain-language job, short explanation, and valid category destination. The modules use editorial borders and typography, not generic rounded image cards.

### 3.4 Bench-Tested Core Products

A three-product editorial rail sourced from the existing best-seller data:

- strong image treatment on neutral paper;
- product name, price, category, rating/review count where available;
- quick add uses the existing cart store;
- product link remains the primary card action;
- no invented stock, shipping, scarcity, or testing claims.

On small screens this becomes a horizontal snap rail or stacked list without truncating essential product information.

### 3.5 The BrewCraft Method

A dark blue-green split section that explains the selection philosophy:

- tools are organized around decisions and repeatability;
- concise proof points: practical specifications, process-oriented selection, and guidance for small-batch makers;
- supporting product/equipment image from the existing local library;
- CTA leads to the About page or a relevant Learn page without creating a new route.

This is the homepage’s primary brand-authority moment.

### 3.6 Batch Notes

Three editorial learning cards using existing Learn routes:

- Beginner Guide;
- Brewing Tips;
- Setup Ideas.

The first story receives stronger hierarchy. Each card shows content type, reading value, headline, and destination. Copy must describe content that exists on the linked page.

### 3.7 Final Conversion

Newsletter becomes a compact “batch list” section:

- one concise benefit statement;
- email field and clear submit action;
- no promise of a working marketing integration;
- submission feedback describes only the visible interaction and does not claim delivery or enrollment unless implemented.

The existing global footer follows immediately after it and retains real payment brand icons.

## 4. Visual System

### Palette

- Batch paper: `#F3EEE3`
- Paper shadow: `#D8D3C7`
- Workshop ink: `#172B31`
- Deep apparatus blue-green: `#16363C`
- Oxidized copper: `#A9472B`
- Supporting copy: `#465A5E`
- Light ink on dark: `#F4EDDF`

The redesign may introduce page-scoped variables so existing internal pages are not unintentionally restyled.

### Typography

- editorial display: system serif stack headed by Georgia;
- navigation, product data, and body copy: existing Geist/system sans stack;
- measurements and batch labels: existing Geist Mono/system mono stack;
- large serif headlines use tight tracking and controlled line breaks;
- uppercase mono labels remain short and supplemental.

### Shape and Surface

- square or subtly softened corners only;
- thin rule lines, paper blocks, stamped annotations, and specification plates;
- no ornamental SVG drawings or simulated brewing equipment;
- product and editorial assets must use real local images.

### Motion

- light entrance transitions for major sections;
- hover states emphasize border, text, and small image movement;
- no looping floating or shimmer effects;
- `prefers-reduced-motion` continues to disable nonessential motion.

## 5. Component Architecture

`src/app/page.tsx` remains the server entry and supplies product data.

Homepage components will be replaced or substantially rewritten:

- `HeroSection.tsx` — Batch Ledger hero and featured equipment;
- `CategoryGrid.tsx` — process-led stage navigation;
- `BestSellers.tsx` — editorial product rail with existing cart behavior;
- `BrandStory.tsx` — BrewCraft Method split story;
- `ProcessTimeline.tsx` — removed from page composition or repurposed only if it provides distinct value;
- `Newsletter.tsx` — compact batch-list conversion;
- new `BatchNotes.tsx` — links to the three existing Learn pages.

Shared product types, route helpers, Zustand cart behavior, header/search/cart drawer, and footer/payment icons remain authoritative.

## 6. Content and Data Rules

- Product names, prices, ratings, review counts, images, categories, and slugs come from the existing product data.
- Category counts and routes come from existing category data.
- All image sources remain local.
- Do not introduce claims such as “tested,” “certified,” “ships today,” “secure payment active,” or “best in class” unless supported by current project data.
- No “demo,” “coming soon,” “not active,” “under construction,” “launching,” or similar customer-facing language anywhere in homepage output.
- Existing incomplete backend integrations are not discussed in customer-facing copy.

## 7. Responsive and Accessibility Requirements

- Desktop target: editorial split layouts with a maximum readable content width.
- Tablet: collapse hero and method split sections without changing content order.
- Mobile: primary message and CTA appear before the hero product; stage modules use two columns or a readable single-column sequence; product actions remain touch-safe.
- Maintain visible keyboard focus, semantic headings, valid links/buttons, descriptive image alt text, and WCAG AA text contrast.
- Avoid hover-only information and preserve reduced-motion behavior.

## 8. Verification

The implementation is complete when:

- homepage layout is visibly and structurally different from the current page;
- every homepage navigation and CTA resolves to an existing route;
- featured products use real catalog data and images;
- quick-add behavior updates the existing cart;
- no staging/demo/launch language is present in rendered homepage content;
- real payment marks remain in the footer;
- desktop and mobile screenshots show no crop, overflow, unreadable text, or broken spacing;
- `npm run build` completes without errors;
- existing non-home routes continue to build.

## 9. Out of Scope

- creating new product, checkout, account, policy, or editorial routes;
- enabling live checkout, authentication, newsletter delivery, or inventory systems;
- rewriting the full site design system beyond the header/footer adjustments needed for homepage coherence;
- changing product catalog data.

## Self-Review

- The design makes a structural change rather than reskinning the current homepage.
- The visual language is tied to home brewing through batch logs, process stages, measurements, apparatus photography, and field-note content.
- The shopping path supports both beginners and experienced brewers.
- The proposed sections map to existing routes and data.
- Unsupported commercial or operational claims are explicitly prohibited.
- Mobile, accessibility, motion, and verification requirements are defined.

