# GenericPricingScript: a CSV rate card with no code

GenericPricingScript is built into the platform. Pick it as the product variant's pricing script and paste a configuration into **Pricing script configuration**. You don't write any code.

[`config.json`](config.json) prices a banner from [`../data/banner-ratecard.csv`](../data/banner-ratecard.csv), uploaded to Global Data:

```json
{
    "filePath": "banner-ratecard.csv",
    "priceColumnName": "PricePerUnit",
    "setupCostColumnName": "Setup",
    "quantityColumnName": "MinQty",
    "useTierPrice": true,
    "skuColumnName": null,
    "defaultPrice": 0,
    "debugMode": true
}
```

| Setting | Value here | What it does |
|---|---|---|
| `filePath` | `banner-ratecard.csv` | The file in Global Data. Use `/` for a sub-folder, never `\`. |
| `priceColumnName` | `PricePerUnit` | The column that holds the unit price. Required. |
| `setupCostColumnName` | `Setup` | Optional one-off charge, spread over the quantity: setup ÷ quantity is added to each unit. |
| `quantityColumnName` | `MinQty` | The column that holds the quantity break. |
| `useTierPrice` | `true` | Use the row with the highest `MinQty` that does not exceed the quantity ordered. With `false`, the quantity must match exactly. |
| `skuColumnName` | `null` | The built-in default is `"SKU"`. `null` turns SKU matching off. |
| `defaultPrice` | `0` | The price when no row matches. **The built-in default is 10000.** `0` falls back to the product's own price. |
| `debugMode` | `true` | Shows the matching steps in the admin Test panel. Set it to `false` before going live. |

## How rows are matched

- Every other CSV column (here `Material` and `Size`) must be a product attribute with **exactly** that name.
- Values are matched on the text of the selected attribute value, so `PVC 440gsm` in the CSV must be `PVC 440gsm` on the product. The match is case-sensitive.
- If a column has no matching product attribute, the script shows an alert and charges `defaultPrice`.
- A cell can hold several values separated by `;`, for example `A1;A0`, so they share one price.
- The first matching row wins.

Expected with this CSV: PVC 440gsm, 2000x800, quantity 1 is 28.80 + 15.00 setup = **43.80** per banner. Quantity 10 is 23.04 + 1.50 = **24.54**.

When you need rules on top of the CSV, such as a surcharge or a computed tier table, see [`../product/csv-rate-card.js`](../product/csv-rate-card.js).
