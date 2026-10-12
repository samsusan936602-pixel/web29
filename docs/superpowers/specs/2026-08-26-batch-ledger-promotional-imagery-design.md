# Batch Ledger Promotional Imagery — Design Specification

**Date:** 2026-08-26  
**Selected visual target:** the first ImageGen hero candidate displayed on 2026-08-26  
**Scope:** Homepage promotional imagery only. Catalog product photography, product data, prices, categories, cart behavior, and existing routes remain unchanged.

## Outcome

Give the BrewCraft Lab homepage an editorial campaign layer that feels like an independent American home-brewing workshop: warm, tactile, precise, and human. The selected Hero image becomes a brand scene, not product photography. The homepage continues to sell from authentic catalog images farther down the page.

## Asset Plan

### 1. Hero image

- **Destination:** `public/images/brand/hero-batch-ledger-workshop-v1.png`
- **Source:** the selected first ImageGen candidate.
- **Role:** full-bleed visual field in the Hero, with the existing headline and CTAs placed in its deliberate left-side negative space.
- **Composition:** 16:9, calm darker left 40%, home brewer and generic workshop tools on the right, a clear lower-right area for the existing short information plate.
- **Art direction:** early-morning Colorado garage workshop, walnut bench, deep blue-green walls, copper detail, cream batch notebook, controlled warm sunlight, natural editorial photography.
- **Hard constraints:** no logo, visible text, label, packaging, price, watermark, alcohol bottle or glass, identifiable sellable product, or stock-photo pose.

### 2. BrewCraft Method image

- **Destination:** `public/images/brand/method-batch-ledger-workbench-v1.png`
- **Role:** replace the current non-product marketing visual in the BrewCraft Method section.
- **Composition:** vertical-friendly editorial still life; generic batch notebook, measuring glassware, wood, paper, and subtle workshop hardware. No specific sellable equipment should be the visual subject.
- **Art direction:** same dark blue-green, paper ivory, walnut, and oxidized-copper language as the Hero; lower contrast than the Hero so the section still reads as supporting content.
- **Hard constraints:** same exclusions as the Hero, especially no product packshot or brand/product text.

## Page Treatment

- Convert the Hero media half into a full-width campaign image field and retain the headline, CTA destinations, and navigation behavior.
- Keep headline copy on the image's designed left safe area; apply only the minimum dark translucent surface needed for accessible contrast.
- Remove the Hero's product-specific capacity/material panel because the campaign image is not catalog photography; replace it with a non-commercial brand/process annotation.
- Keep all product imagery in Best Sellers and the stage grid real and sourced from the existing local catalog.
- Replace only the BrandStory right-hand marketing image with the generated still life; its copy, principles, and About link remain unchanged.

## Responsive Requirements

- Desktop: use the Hero as a 16:9 landscape cover with `object-position: right center`; copy remains in the left safe area.
- Mobile: prioritize the copy above the image crop or keep it on a solid accessible surface; crop to retain the brewer/workbench rather than the empty left field.
- Preserve visible keyboard focus, descriptive alt text that identifies the scene as a brand/workshop image, and reduced-motion behavior.

## Content Integrity

- Generated photography is used only as generic brand atmosphere and editorial storytelling.
- It cannot appear on product cards, product detail pages, category merchandising that implies a specific item, price/feature panels, or purchase claims.
- The generated scene must not imply live checkout, product certification, inventory, shipping, or testing claims.

## Acceptance Criteria

- Both generated assets are stored inside the project before source files reference them.
- Hero and Method images share one coherent photographic style.
- The Hero still presents readable headline, CTAs, and all active links at desktop and mobile widths.
- Actual catalog product images remain untouched in product and category modules.
- No AI-generated asset contains visible text, brand names, watermarks, or identifiable product packaging.
- The homepage builds successfully and the rendered page has no broken image requests.

## Self-Review

- Scope is limited to two non-product promotional images and their consuming homepage sections.
- Asset use is explicitly separated from authentic catalog photography.
- The selected image composition and intended responsive crop are specified.
- No product, operational, or payment claim is introduced.
