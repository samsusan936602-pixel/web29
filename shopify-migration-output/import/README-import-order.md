# Draft import order

1. Complete `product-review-map.csv` for every record. Replace all blank Vendor, SKU, price, barcode, product copy, media rights, inventory and compliance fields with confirmed data.
2. In `products.csv`, replace the staging fields before upload. The file deliberately contains `Status=draft`, a single `Default Title` variant, inventory 1000, blank weight, and no image URLs.
3. Create the five Collections using `collections.csv`; then apply `collection-product-map.csv` only to approved products.
4. Create product metafield definitions from `metafield-map.csv` and populate only confirmed values.
5. Create Blog `journal` and import the three articles from `blog-articles-backup.csv` as drafts after editorial and image-rights review.
6. Create Pages as drafts from `source-page-manifest.csv`. Send every policy source text through legal and operations review before putting it in Shopify Policies or publishing a Page.
7. Build menus from `menus.csv`, configure Search & Discovery, then import verified redirects from `redirects.csv` after checking the final domain and object handles.
8. Do not upload `image-map.csv` review copies until image rights are confirmed. The map is a quarantine record, not a Shopify media import list.