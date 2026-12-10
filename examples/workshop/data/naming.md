# Workshop naming sheet

Scripts use exactly these names. The storefront is seeded with exactly these names. Every product name starts with `WS ` so the example data is easy to find next to your own products.

## Products
| Product | Demo | Script | Attributes (name → values) | Other setup |
|---|---|---|---|---|
| WS Markup Demo | 1 | 01-first-markup.js | none | Price £16.73 |
| WS Business Cards | 2 | 02-quantity-breaks.js | none | Quantity selector allows any quantity |
| WS Postcards | 3 | 03-config-margins.js | `Turnaround` → Standard, Rush | ScriptConfig JSON (margin 0.30) |
| WS Letterheads | 3 | 03-config-margins.js | `Turnaround` → Standard, Rush | ScriptConfig JSON (margin 0.45) |
| WS Flyers | 4 | 04-attributes.js | `Paper` → 130gsm Silk, 170gsm Silk, 350gsm Card; `Lamination` → None, Gloss, Soft Touch; `Sides` → Single, Double; `Turnaround` → Standard, Express | Specification `BaseCostPer100` = 12 |
| WS Banner | 5, 12 | 05-area-banner.js, then 12-messages.js | `Width` (text box, mm); `Height` (text box, mm); `Eyelets` → None, Every 50cm | – |
| WS Booklet | 6 | 06-uploaded-booklet.js | `Artwork` (file upload, PDF); `Binding` → Saddle Stitch, Perfect Bound | – |
| WS Rate Card Banner | 7 | GenericPricingScript (JSON config) | `Material`, `Size` (values from banner-ratecard.csv) | – |
| WS Rate Card Banner Plus | 8 | 08-csv-lookup.js | `Material`, `Size` (same values) | Shown on a landing page with tier pricing |
| WS Trade Cards | 9 | 09-roles-departments.js | none | – |
| WS Business Cards - Mix | 10 | 10-basket-volume.js | `Design` → Design A, Design B, Design C | Session in product scripts on (the default) |

## Files in GlobalData
| File | Used by |
|---|---|
| `banner-ratecard.csv` | Demos 7 and 8, megascript close |

## Customers, roles and departments
| Account | Role | Department (cost code) | Used by |
|---|---|---|---|
| ws-retail@example.com | Registered | – | 9, 10, 11 |
| ws-trade@example.com | Registered + `Trade` | – | 9, 11c |
| ws-marketing@example.com | Registered | Marketing (`MKT`) | 9 |

## Checkout, shipping, discounts
| Item | Name |
|---|---|
| Checkout attribute | `Priority Production` (checkbox), with 11a-checkout-priority.js |
| Shipping method | Shipping.CustomScript plugin, with 11b-shipping.js |
| Discount | `Trade bundle 5%` (order subtotal, 5%), requirement DiscountRules.CustomScript with 11c-discount-rule.js |

## Megascript
| Item | Name |
|---|---|
| Megascript | `WS GetPrice Quote`, API trigger, calls `Run.Products.GetPrice` for WS Rate Card Banner Plus |
