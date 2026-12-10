# G3 talk track: attributes, area and the uploaded file

One rule to say once, before Demo 4: **a pricing script returns the price of one item.** The basket multiplies it by the quantity. The flyer script works out the line total, as a print shop thinks, and divides by the quantity at the end.

### Demo 4: Flyer configurator
- **Pain:** "Our price list lives in a spreadsheet, and the website can't follow it."
- **What we change:** the price list is three small tables at the top of `04-attributes.js`. The base cost per 100 comes from the product Specification `BaseCostPer100`, so a merchandiser edits it without touching the script.
- **What to click:** WS Flyers product page, pick the options and change the quantity. Then admin Test on the script.
- **Expected:** 500 flyers, 170gsm Silk, Gloss, Double, Express:
  - print 12 × 500 / 100 × 1.2 = 72.00, lamination 0.02 × 500 = 10.00
  - (72 + 10) × 1.25 × 1.20 = 123.00, £0.246 each. The page shows the unit price rounded to the penny: **£0.25** (basket line 500 × 0.25 = **£125.00**)
  - Same options at 1000: (144 + 20) × 1.25 = 205.00, £0.205 → page **£0.20** (line **£200.00**). Express is not charged from 1000 up.
  - 999 with Express: 245.75, £0.246 → **£0.25** (line **£249.75**), so 999 flyers cost more than 1000. That is the threshold talking point.
  - Live edit: change `BaseCostPer100` to 14 and the 500 price becomes (84 + 10) × 1.25 × 1.20 = 141.00, £0.282 → **£0.28** (line **£140.00**).
- **Benefit:** the script sees the fully configured product, and the price list is data you can read.
- **Fallback:** the admin Test button only sends the pre-selected options (130gsm Silk, None, Single, Standard), so at the default 500 it shows `Paper: 130gsm Silk -> 1`, `Express requested: false`, `Line total: 60.00` and result 0.12. The 123.00 path only shows on the storefront page. Keep a dry-run screenshot of it.

### Demo 5: Large format per m²
- **Pain:** "The signage team prices banners on paper: area times rate, plus eyelets, with a minimum."
- **What we change:** the paper formula becomes one function, `bannerPrice(widthMm, heightMm, eyelets)`. Demo 12 reuses it as it is.
- **What to click:** WS Banner product page, type Width and Height, pick Eyelets.
- **Expected:**
  - 2000 × 800 mm, Every 50cm: 1.6 m² × £18 = 28.80, perimeter 5.6 m × £1.50 = 8.40, total **£37.20**
  - Same size, no eyelets: **£28.80**
  - 500 × 300 mm, Every 50cm: 0.15 × 18 = 2.70, plus 1.6 × 1.50 = 2.40, subtotal 5.10, so the minimum applies: **£25.00**
  - Width left empty or typed as "abc": **£25.00**, no error
- **Benefit:** any formula the shop uses on paper can live on the website.
- **Fallback:** the admin Test panel sends no text-box values, so Test prints `Width or height missing or not a number, showing the minimum charge` and returns 25. That is still a useful moment: it shows the guard working. For 37.20, use the storefront product page, or the screenshot taken during the dry run.

### Demo 6: Price follows the artwork
- **Pain:** "Every booklet is quoted by hand after upload, and wrong artwork is found in production."
- **What we change:** the script reads the uploaded PDF: page count and page size. Price is £0.06 per page plus binding, per copy. Saddle stitch with a page count that is not a multiple of 4 gets an alert. Pages that are not A4 get a warning.
- **What to click:** WS Booklet, quantity 50, upload each file from `data\sample-pdfs\`, switch Binding.
- **Expected (50 copies):**

  | File | Saddle Stitch | Perfect Bound | Buyer message |
  |---|---|---|---|
  | 12pp A4 | 12 × 0.06 + 0.40 = 1.12 → **£56.00** | 1.92 → **£96.00** | none |
  | 14pp A4 | 1.24 → **£62.00** | 2.04 → **£102.00** | alert (saddle stitch only) |
  | 24pp A5 | 1.84 → **£92.00** | 2.64 → **£132.00** | warning: not A4 |

  Before any upload: the product price, £1.12 (**£56.00** for 50).
- **Mention, don't demo:** one line writes the weight back, sheets × 5 g (12pp = 30 g per copy), so shipping uses the real weight. It only applies once a job exists, so in the basket, not on the product page.
- **Benefit:** no quoting by hand, and wrong artwork is caught before production.
- **Fallback:** the admin Test button has no uploaded file, so it always returns `1.12` with `No artwork uploaded yet`. Page counts, the alert and the warning only appear on the storefront product page after an upload. Keep screenshots of the three uploads from the dry run (14pp A4 Saddle Stitch: £1.24 and the multiple-of-4 alert).
- **Watch out:** the alert and the warning both show as plain text under the price, styled the same, so point at the wording. The upload control accepts any file type (admin has no PDF-only setting); the script only reads PDFs.
