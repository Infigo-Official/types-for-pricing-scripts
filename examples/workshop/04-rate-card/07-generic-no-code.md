# Demo 7: the no-code rate card

Product **WS Rate Card Banner**. Pricing script **GenericPricingScript** (built into the platform). Nothing to write: pick the script, paste the settings below, save.

## What to paste

Paste the contents of `07-generic-no-code.json` into **Pricing script configuration** on the product variant:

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

## What each line means

| Setting | Our value | What it does |
|---|---|---|
| `filePath` | `banner-ratecard.csv` | The file in Global Data. Use `/` for a sub-folder, never `\`. |
| `priceColumnName` | `PricePerUnit` | Column holding the price per banner. Required. |
| `setupCostColumnName` | `Setup` | Optional one-off charge. It is spread over the quantity: setup ÷ quantity is added to each banner. |
| `quantityColumnName` | `MinQty` | Column holding the quantity break. |
| `useTierPrice` | `true` | Use the row with the highest `MinQty` that is not above the quantity ordered. With `false`, the quantity must match exactly. |
| `skuColumnName` | `null` | Our CSV has no SKU column. The built-in default is `"SKU"`; `null` switches SKU matching off. |
| `defaultPrice` | `0` | Price when no row matches. **The built-in default is 10000.** `0` makes it fall back to the product's own price. |
| `debugMode` | `true` | Shows the matching steps in the admin Test panel. Set to `false` when you go live. |

## The rules the script follows

- Every other CSV column (here `Material` and `Size`) must be a product attribute with **exactly** that name. Values are matched on the text of the selected value, so `PVC 440gsm` in the CSV must be `PVC 440gsm` on the product.
- If a column has no matching product attribute, the script shows an alert and charges `defaultPrice`.
- A cell can list several values separated by `;` (for example `A1;A0`) to share one price.
- The first matching row wins.
- With "Enable dynamic tier price updates" switched on, the same settings also fill the product page tier table.

## Other settings the script accepts (not used here)

- `attributesMappings`: copy a CSV value into a product attribute.
- `itemPropertyAdjustments`: copy a CSV value into an item field such as `Weight`.
- `takeIntoAccountBatchRecord`: multiply the quantity by the number of records in a data-driven job.
- `baseFileName`, `separator`, `splitMapping`, `subDirectory`: pick one CSV per attribute combination instead of one big file (used only when `filePath` is empty).
- `areaPricing`: price per m² from Width and Height attributes.

The full list, with an example, appears under **Example script configuration** once the script is attached and saved.
