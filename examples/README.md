# Example pricing scripts

These are working pricing scripts you can copy, run and adapt. Each one is plain ES5 JavaScript, type-checks against this package, and can be pasted into admin as it is. Read [COMPATIBILITY.md](../COMPATIBILITY.md) first: it lists what the script engine supports.

Each script's header comment gives:
- the scenario,
- the products, attributes and files it expects,
- the expected price for a sample input.

## Product pricing scripts ([`product/`](product))

| Script | Scenario | Shows |
|---|---|---|
| [markup-rounding.js](product/markup-rounding.js) | Price from cost with a margin, rounded to .49 / .99, with a minimum line price | margin, rounding, `debug` |
| [quantity-breaks.js](product/quantity-breaks.js) | Pack prices, stepped or as a smooth curve | `HelperMethods.FindTier`, `InterpolatePrice` |
| [config-margins.js](product/config-margins.js) | Margin, minimum charge and rush surcharge set per product, without code changes | `Configuration.ScriptConfig()`; sample configs `config-margins.*.json` |
| [flyer-attributes.js](product/flyer-attributes.js) | Flyer price from paper, lamination, sides and turnaround | attributes, product specifications |
| [banner-area.js](product/banner-area.js) | Large format priced per m², eyelets per metre, minimum charge | text-box attributes, input guards |
| [booklet-from-pdf.js](product/booklet-from-pdf.js) | Booklet priced from the uploaded PDF's page count and size | `Item.getFileInfo`, `alert`, `warning` |
| [csv-rate-card.js](product/csv-rate-card.js) | CSV rate card plus a surcharge, and a tier table built from the same CSV | `Item.getRowsFromLookup`, `Item.PricingTiers`, `setTierPrice` |
| [roles-departments.js](product/roles-departments.js) | Retail, trade and a corporate contract price on one product | `Item.CustomerRoles`, `HelperMethods.Contains`, `Item.DepartmentCostCode` |
| [basket-volume.js](product/basket-volume.js) | Volume discount across every design of a product in the basket | `Item.CartItems`, `Item.CartItemIndex`, basket `alert` |
| [buyer-messages.js](product/buyer-messages.js) | Tell the buyer why the price is what it is | `alert`, `warning`, `debug` with message areas |
| [debugging.js](product/debugging.js) | Inspect inputs, guard against null, compare platform values safely | `Item.ToJson`, `Function expected`, `==` vs `===` |

## Checkout, shipping and discount scripts ([`checkout/`](checkout))

| Script | Scenario | Shows |
|---|---|---|
| [checkout-attribute-priority.js](checkout/checkout-attribute-priority.js) | A checkout option charged at a percentage of the basket, with a minimum | checkout attribute script, `Session` |
| [shipping-weight-destination.js](checkout/shipping-weight-destination.js) | Delivery priced by weight and destination, with a remote-area surcharge | shipping script, `CheckoutItem` (a .NET array: `Items.Length`) |
| [discount-requirement.js](checkout/discount-requirement.js) | A discount only for trade customers ordering 3 or more | discount requirement script |

## No code: GenericPricingScript ([`generic-pricing-script/`](generic-pricing-script))

Configure the built-in GenericPricingScript with JSON to price from a CSV rate card. See its [README](generic-pricing-script/README.md).

## Data ([`data/`](data))

- `banner-ratecard.csv`: the rate card used by `csv-rate-card.js` and the GenericPricingScript example. Upload it to Global Data.
- `sample-pdfs/`: 12-page A4, 14-page A4 and 24-page A5 booklets for `booklet-from-pdf.js`.

## Write your own in VS Code

[`kit/`](kit) sets up VS Code with autocomplete, hover help and error checking. There is no build step. See the [kit README](kit/README.md):

```
cd kit
npm install
npm run check
```

## Checking the examples in this repository

`examples/jsconfig.json` type-checks every example against the definitions in `v1/`, so a change to the types that breaks an example shows up straight away:

```
npx tsc -p examples/jsconfig.json
```
