# G3 storefront setup

Names must match exactly: the scripts look attributes and specifications up by name.

## Before you start
- **Weight unit:** Configuration > Measures, base weight is **kg** (the default). `06-uploaded-booklet.js` writes the weight in kg. If the store uses grams, change `STORE_UNITS_PER_GRAM` to 1.
- **Price rounding:** Order settings > "Round Price during calculation" (`ordersettings.roundpricesduringcalculation`) should be **off**, the default. If it is on, the flyer unit price £0.246 is rounded to £0.25 and the 500-flyer line shows £125.00 instead of £123.00.
- **Specifications in scripts:** the CM setting `Legacy:SpecificationsInPricingScript` must be true (the default).

## WS Flyers (Demo 4)
- Script: `04-attributes.js`. Product price: any (the script sets the price). Quantity: allow any quantity, at least 500 and 1000.
- Attributes, all **Dropdown list**, all required:

  | Attribute | Values, in this order |
  |---|---|
  | `Paper` | 130gsm Silk, 170gsm Silk, 350gsm Card |
  | `Lamination` | None, Gloss, Soft Touch |
  | `Sides` | Single, Double |
  | `Turnaround` | Standard, Express |

  Leave every value's price adjustment at 0. The script holds the prices.
- Specification attribute: create `BaseCostPer100` and add it to the product with the custom value **12** (free text, or an option named `12`).

## WS Banner (Demo 5, reused by Demo 12)
- Script: `05-area-banner.js`. Product price: £25.00. Quantity: 1.
- Attributes:

  | Attribute | Control | Notes |
  |---|---|---|
  | `Width` | Text box | Required. Prompt "Width (mm)" |
  | `Height` | Text box | Required. Prompt "Height (mm)" |
  | `Eyelets` | Dropdown list | Values: None, Every 50cm. Required |

## WS Booklet (Demo 6)
- Script: `06-uploaded-booklet.js`. Product price: **£1.12** (shown until a PDF is uploaded). Quantity: allow 50.
- Attributes:

  | Attribute | Control | Notes |
  |---|---|---|
  | `Artwork` | File upload | Required. Allowed extension: pdf. Files must be under 10 MB, or page count and size are not read |
  | `Binding` | Dropdown list | Values: Saddle Stitch, Perfect Bound. Required |

- Test files: `..\data\sample-pdfs\booklet-12pp-A4.pdf`, `booklet-14pp-A4.pdf`, `booklet-24pp-A5.pdf`.

## Rehearsal check
| Product | Input | Expected |
|---|---|---|
| WS Flyers | 500, 170gsm Silk, Gloss, Double, Express | £123.00 |
| WS Flyers | 1000, same options | £205.00 |
| WS Banner | 2000 × 800, Every 50cm | £37.20 |
| WS Banner | 500 × 300, Every 50cm | £25.00 |
| WS Booklet | 50 × 14pp A4, Saddle Stitch | £62.00 and an alert |
| WS Booklet | 50 × 24pp A5, Saddle Stitch | £92.00 and a warning |
