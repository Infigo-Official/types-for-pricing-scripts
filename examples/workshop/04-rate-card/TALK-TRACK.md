# G4 talk track: your own CSV rate card, with or without code

**Opening line (10 seconds):** "Your estimator keeps the price list in Excel. Export it, upload it, and the storefront follows. No developer, no release."

Slide: the Excel sheet. One row per material, size and quantity break, with a setup charge. Save As → CSV → `banner-ratecard.csv`.

Numbers come from `data\workshop-prices.md`, section "Demo 7 and 8". Prices are per banner, excluding tax.

---

### Demo 7: Upload the spreadsheet, configure, done
- **Pain:** "Every price change in Excel means a ticket to someone who writes code."
- **What we change:** nothing in code. The built-in **GenericPricingScript** is attached to WS Rate Card Banner, with eight settings pasted as JSON (`07-generic-no-code.json`). Then, live: change one cell in the CSV and upload it again.
- **What to click:** product page, choose PVC 440gsm, 2000x800, qty 10 → admin, Global Additional Data, upload the edited CSV (replace) → refresh the product page.
- **Expected:** qty 1: 28.80 + 15.00 setup = **£43.80**. qty 10: 23.04 + 15.00 / 10 = **£24.54** (line £245.40). Edit the qty 10 cell to 21.50, upload: 21.50 + 1.50 = **£23.00** (line £230.00).
- **Benefit:** the price list owner changes prices, not a developer.
- **Fallback:** admin Test panel (default PVC 440gsm, 2000x800, qty 1) shows `43.8`. With `debugMode` on, the console lines show `Found a valid tier` for the MinQty 1 row.

**Be honest about "no code" (say this):** "No code" means you pick a ready-made script and fill in a settings box. Your CSV must follow its rules: columns named exactly like your product attributes, one price column, optional setup and quantity-break columns. Anything beyond that, such as a surcharge, needs a line of script. That is Demo 8.

---

### Demo 8: Same CSV, your own rules
- **Pain:** "The price list is right, but outdoor banners need weatherproof finishing, and the stock script cannot do that."
- **What we change:** `08-csv-lookup.js` on WS Rate Card Banner Plus. One call, `Item.getRowsFromLookup('banner-ratecard.csv', ['Material','Size'], [material, size])`, finds the rows. Our rule adds 10% to the print price for PVC and Mesh.
- **What to click:** product page, PVC 440gsm, 2000x800, qty 10 → switch to Fabric 210gsm, A0, qty 5 → admin Test.
- **Expected:** PVC qty 10: 23.04 × 1.10 = 25.344, + 1.50 = **£26.84** (stock script: £24.54). Fabric A0 qty 5 (indoor, no surcharge): 23.40 + 20.00 / 5 = **£27.40**.
- **Benefit:** same file, your rules on top. The estimator still owns the prices.
- **Fallback:** Test panel debug lines: `PVC 440gsm, 2000x800: 4 quantity breaks found, outdoor: true` and `Quantity 1: 46.68 per banner`.

---

### The tier-table moment (end of Demo 8, about 90 seconds)
- **Pain:** "Our price table on the product page says one thing, the basket says another."
- **What we change:** nothing new. The same script has an `if (Item.IsTierPriceMode)` branch. It loops over `Item.PricingTiers` (the quantities 1, 5, 10, 25 set on the product) and calls `setTierPrice(qty, price)` with prices from the same CSV.
- **What to click:** WS Rate Card Banner Plus product page. Point at the tier table. Change Material to Fabric 210gsm and Size to A0. The table refreshes.
- **Expected:**

  | Qty | PVC 440gsm, 2000x800 | Fabric 210gsm, A0 |
  |---|---|---|
  | 1 | 31.68 + 15.00 = **£46.68** | 26.00 + 20.00 = **£46.00** |
  | 5 | 28.512 + 3.00 = **£31.51** | 23.40 + 4.00 = **£27.40** |
  | 10 | 25.344 + 1.50 = **£26.84** | 20.80 + 2.00 = **£22.80** |
  | 25 | 22.176 + 0.60 = **£22.78** | 18.20 + 0.80 = **£19.00** |

- **Benefit:** update the CSV and every price follows: the product page, the tier table and the basket.
- **Fallback:** if the table shows the placeholder prices, "Enable dynamic tier price updates" is off. Show this table on the slide instead.

Side note if asked: the stock GenericPricingScript also fills the tier table, without the surcharge (PVC 2000x800: £43.80, £28.92, £24.54, £20.76).

---

### Which CSV function, when (30 seconds, slide)

| Function | Use it when | Notes |
|---|---|---|
| `Item.getRowsFromLookup(file, columns, values)` | A large price table where you match on a few columns | Builds an index once and caches it. Returns the header row plus only the matching rows. Matching ignores case. |
| `Item.getGlobalFileCsvContent(file)` | A small file, or you need every row (for example, to list all materials) | Returns the whole file as rows and columns. You do the looping. |
| `parseCsv(text, ...)` | You already hold CSV text: an uploaded file's content, a text box, a setting | Not read from Global Data. Converts numbers unless you switch that off. |

All three return platform strings for text cells. Compare with `==` or `String(cell)`, never `indexOf`.

**One gotcha to mention:** files read from Global Data are cached for up to 60 minutes. Uploading with "replace" clears that cache at once. So upload your CSV first, then test.
