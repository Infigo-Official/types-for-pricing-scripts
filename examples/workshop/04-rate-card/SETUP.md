# G4 setup checklist: CSV rate card (Demos 7 and 8)

Do the steps in this order. Step 1 must come before you test anything (see the cache note).

## 1. Upload the CSV to Global Data
1. Admin → **Configuration → Resources → Global Additional Data**. You need the ACL permission `GlobalAdditionalDataListing`.
2. Upload `data\banner-ratecard.csv` to the **top level**, not into a sub-folder. Both scripts ask for `banner-ratecard.csv` with no folder.
3. Open the preview and check the header row: `Material,Size,MinQty,Setup,PricePerUnit`, followed by 48 rows.

**Cache note.** The platform caches what it reads from Global Data for up to 60 minutes, and it also caches "file not found". Uploading with **replace existing file** (or deleting the file) clears that cache straight away. Uploading a file that was not there before does not. If you tested a product before the file existed and still see "not found", upload the file again with replace.

For the live edit in Demo 7, keep a second copy ready, `banner-ratecard.csv` with PVC 440gsm, 2000x800, MinQty 10 changed from `23.04` to `21.50`. Upload it with replace. Put the original back after the session.

## 2. Product attributes
Admin → **Catalogue → Attributes → Product Attributes**. Create these two if they do not exist. The names must match the CSV headers exactly.

| Attribute | Values (exact text, as in the CSV) |
|---|---|
| `Material` | `PVC 440gsm`, `Mesh 340gsm`, `Fabric 210gsm` |
| `Size` | `A1`, `A0`, `2000x800`, `3000x1000` |

The stock script (Demo 7) matches value text **exactly, including case**. `getRowsFromLookup` (Demo 8) ignores case. Use the exact text and both work.

## 3. Product: WS Rate Card Banner (Demo 7, no code)
1. Create the product. Price **£49.00**: this is only the fallback when no CSV row matches.
2. Add `Material` and `Size` as **dropdown**, **required** attributes with all values above. Pre-select **PVC 440gsm** and **2000x800**. The admin Test button uses the pre-selected values.
3. Product variant → **Attach a price script** → choose **GenericPricingScript** → Save.
   - If GenericPricingScript is not in the list, it has not been installed on this platform. Stop and raise it before the session.
4. After saving, the **Pricing script configuration** box appears, with **Example script configuration** below it. Paste the contents of `07-generic-no-code.json` → Save.
5. Click **Test**. Expected result: `43.8`.
6. Optional, if you want to show that the stock script also fills the tier table: add tier prices at 1, 5, 10 and 25 (see step 4.3).

## 4. Product: WS Rate Card Banner Plus (Demo 8, custom rules and tier table)
1. Admin → **Catalogue → Products → Pricing Scripts** → add a pricing script named `WS 08 CSV Lookup`. Paste `08-csv-lookup.js` exactly as it is.
2. Create the product, with the same price (£49.00) and the same two attributes, required values and pre-selection as step 3.
3. Product variant → **Tier prices**: add four tiers for all customer roles, at quantities **1, 5, 10 and 25**. Use any price (for example £49.00). The script replaces these prices in the table. The quantities are what count.
4. **Attach a price script** → `WS 08 CSV Lookup` → Save. Leave the configuration box empty.
5. Click **Test**. Expected result: `46.68`. The debug lines show `PVC 440gsm, 2000x800: 4 quantity breaks found, outdoor: true`.

## 5. Tier table on the product page
1. Admin → **Configuration → Settings → Catalogue Settings**:
   - **Enable dynamic tier price updates**: on
   - **Ignore tier prices (sitewide)**: off
2. Make sure no MIS plugin is set to handle prices on this platform. If one is, the tier table is not shown.
3. Open WS Rate Card Banner Plus on the storefront. The tier table should read £46.68 / £31.51 / £26.84 / £22.78. Change to Fabric 210gsm and A0. It should refresh to £46.00 / £27.40 / £22.80 / £19.00.
4. Put the product on the workshop landing page (category or home page), so it can be opened in one click during the demo.

## Rehearsal check

| Product | Selection | Qty | Expected per banner |
|---|---|---|---|
| WS Rate Card Banner | PVC 440gsm, 2000x800 | 1 | £43.80 |
| WS Rate Card Banner | PVC 440gsm, 2000x800 | 10 | £24.54 (after the live edit: £23.00) |
| WS Rate Card Banner Plus | PVC 440gsm, 2000x800 | 10 | £26.84 |
| WS Rate Card Banner Plus | Fabric 210gsm, A0 | 5 | £27.40 |

After the session: upload the original CSV again with replace, and set `debugMode` to `false` in the Demo 7 configuration.
