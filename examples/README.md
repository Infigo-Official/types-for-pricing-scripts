# Examples

Working pricing scripts you can copy, run and adapt. Every script is plain ES5 JavaScript, type-checks against this package, and can be pasted into admin as it is. Read [COMPATIBILITY.md](../COMPATIBILITY.md) first: it lists what the script engine supports.

## Workshop examples

[`workshop/`](workshop) holds the scripts from the Pricing Scripts workshop. Each one starts with a real print-shop problem, and its header comment lists the scenario, the storefront setup it needs and the expected price.

| # | Script | Scenario | Shows |
|---|---|---|---|
| 1 | [01-first-markup.js](workshop/01-authoring/01-first-markup.js) | Price from cost, rounded the way a shop prices (.49 / .99) | margin, rounding, minimum line price, `debug` |
| 2 | [02-quantity-breaks.js](workshop/02-tiers-config/02-quantity-breaks.js) | 499 business cards cost more than 500 | `HelperMethods.FindTier`, `InterpolatePrice` |
| 3 | [03-config-margins.js](workshop/02-tiers-config/03-config-margins.js) | Sales changes margins without a developer | `Configuration.ScriptConfig()` with per-product JSON |
| 4 | [04-attributes.js](workshop/03-product-data/04-attributes.js) | Flyer configurator: paper, lamination, sides, turnaround | attributes, product specifications |
| 5 | [05-area-banner.js](workshop/03-product-data/05-area-banner.js) | Large format priced per m², eyelets per metre, minimum charge | text-box attributes, input guards |
| 6 | [06-uploaded-booklet.js](workshop/03-product-data/06-uploaded-booklet.js) | Booklet priced from the uploaded PDF | `Item.getFileInfo` page count and size, `alert`, `warning` |
| 7 | [07-generic-no-code.json](workshop/04-rate-card/07-generic-no-code.json) | Upload a CSV rate card and configure, no code | the stock GenericPricingScript ([notes](workshop/04-rate-card/07-generic-no-code.md)) |
| 8 | [08-csv-lookup.js](workshop/04-rate-card/08-csv-lookup.js) | Same CSV, plus a shop-specific surcharge and a tier table | `Item.getRowsFromLookup`, `Item.PricingTiers`, `setTierPrice` |
| 9 | [09-roles-departments.js](workshop/05-customers-basket/09-roles-departments.js) | Trade, retail and a corporate contract price on one product | `Item.CustomerRoles`, `HelperMethods.Contains`, department cost code |
| 10 | [10-basket-volume.js](workshop/05-customers-basket/10-basket-volume.js) | Volume discount across every design in the basket | `Item.CartItems`, `Item.CartItemIndex`, basket `alert` |
| 11a | [11a-checkout-priority.js](workshop/06-checkout-shipping-discount/11a-checkout-priority.js) | Priority production charged at 15% of the basket, £15 minimum | checkout attribute script |
| 11b | [11b-shipping.js](workshop/06-checkout-shipping-discount/11b-shipping.js) | Weight and destination based delivery with a remote-area surcharge | shipping script, `CheckoutItem` |
| 11c | [11c-discount-rule.js](workshop/06-checkout-shipping-discount/11c-discount-rule.js) | 5% off only for trade buyers ordering 3 or more | discount requirement script |
| 12 | [12-messages.js](workshop/07-messages-debugging/12-messages.js) | Tell the buyer why the price is what it is | `alert`, `warning`, `debug` with message areas |
| 13 | [13-debugging.js](workshop/07-messages-debugging/13-debugging.js) | When it goes wrong: inspect inputs and fix a planted bug | `Item.ToJson`, `Function expected`, the `===` trap |
| – | [close-getprice.megascript.js](workshop/08-megascript-close/close-getprice.megascript.js) | Quote the website price from an API call | Megascript calling `Run.Products.GetPrice` |

Each group folder also has:

- `SETUP.md`: the products, attributes and settings to create in admin so the script runs as written.
- `TALK-TRACK.md`: the expected prices worked out by hand, and the admin Test output to compare with.

[`workshop/data/`](workshop/data) holds the CSV rate card, sample PDFs for example 6, and [naming.md](workshop/data/naming.md), the full list of product, attribute, role and customer names the scripts expect.

## Use them in VS Code

[`workshop/kit/`](workshop/kit) is a ready-made VS Code setup: autocomplete, hover help and error checking, with no build step. Copy the `workshop` folder, then follow the [kit README](workshop/kit/README.md):

```
cd workshop/kit
npm install
npm run check
```

## Checking the examples in this repository

`examples/jsconfig.json` type-checks every example against the definitions in `v1/` (not the published package), so a change to the types that breaks an example shows up straight away:

```
npx tsc -p examples/jsconfig.json
```

No output means no errors. The megascript is excluded: it runs on the Megascripts engine, which these definitions do not cover.
