# Batch Ledger promotional imagery QA

Date: 2026-08-26

## Checks completed

- The selected Hero workshop image is a 1672 × 941 local asset and is served from the homepage.
- The companion Method workbench image is a 1122 × 1402 local asset and is served from the homepage.
- Hero copy is placed in an opaque deep-teal reading panel; the photo remains visible on the right without competing with the primary CTA.
- The Method image uses a full-bleed portrait crop, with its label and catalog summary on high-contrast translucent panels.
- Real catalog product imagery remains in Best Sellers and the category stage grid; no AI image is used in a purchasable product card.
- Desktop and mobile layout rules keep the Hero subject on the right (`object-position` shifts slightly at the small breakpoint) and preserve readable stacked actions on narrow screens.
- Contract tests, focused ESLint, production build, the homepage route, and both image routes pass.

## Browser preview

The in-app browser preview was requested for `http://127.0.0.1:3000`, but Codex queued the tab and the connected Opera browser requires reauthentication. No automated browser screenshot was taken in this environment. The locally running page and image routes return HTTP 200.

## Result

Implementation and delivery checks passed. A visual browser screenshot remains unavailable only because no authenticated in-app browser session is connected.
