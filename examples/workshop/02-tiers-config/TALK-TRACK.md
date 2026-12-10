# G2 talk track: quantity breaks, price curves, settings without code

Both scripts return the price of **one** item. The basket multiplies it by the quantity. The admin **Test** button therefore shows a price per item (for example `0.1101002004`); the `debug` lines show the line total.

### Demo 2: The price cliff
- **Pain:** "A buyer who orders 499 cards pays more than one who orders 500, and support gets the angry email."
- **What we change:** line 1 of the settings, `var MODE = 'stepped';` becomes `var MODE = 'curve';`. Nothing else.
- **What to click:** product page for WS Business Cards: type 499, add to basket. Then 500, add to basket. Paste the `curve` version into the script, save, refresh the basket.
- **Expected (stepped):** the 250 pack sets the price for 250 to 499 cards. 40 / 250 = £0.16 per card.
  - 499 → 0.16 × 499 = **£79.84**
  - 500 → **£55.00** (55 / 500 = £0.11 per card)
  - Bonus: 750 → 0.11 × 750 = **£82.50**, more than 1000 cards at £80.00.
- **Expected (curve):** a straight line between the pack totals either side.
  - 499 → 40 + (499 − 250) × (55 − 40) / (500 − 250) = 40 + 249 × 0.06 = **£54.94**
  - 500 → **£55.00**
  - 750 → 55 + (750 − 500) × (80 − 55) / (1000 − 500) = 55 + 250 × 0.05 = **£67.50**
- **Benefit:** every extra card costs a little more, never less. Prices a buyer can trust.
- **Fallback:** show the Test panel output (Default basket quantity set to 499): stepped `Line total: £79.84`, curve `Line total: £54.94`.

### Demo 3: Sales owns the numbers
- **Pain:** "Every margin change used to be a developer ticket."
- **What we change:** nothing in the script. In admin, on WS Postcards, change `"margin": 0.30` to `"margin": 0.35` in **Pricing script configuration**, then Save.
- **What to click:** WS Postcards product page, quantity 500, Turnaround Standard, then Rush. WS Letterheads, same. Admin: edit the JSON, Save. Back to the product page and refresh.
- **Expected:** the pack price is the cost: 500 → £55.00. Price = cost × (1 + margin), then × (1 + rushPercent) for Rush.
  - The product page shows the unit price. The store rounds it to the penny before the basket multiplies by the quantity, so basket lines use the rounded unit price.
  - Postcards Standard: 55 × 1.30 = 71.50, £0.143 each → page **£0.14**, basket line 500 × 0.14 = **£70.00**. Rush: 71.50 × 1.20 = 85.80, £0.1716 → **£0.17**, line **£85.00**
  - Letterheads Standard: 55 × 1.45 = 79.75, £0.1595 → **£0.16**, line **£80.00**. Rush: 79.75 × 1.20 = 95.70, £0.1914 → **£0.19**, line **£95.00**
  - After the edit (proposed 0.35), Postcards Standard: 55 × 1.35 = 74.25, £0.1485 → **£0.15**, line **£75.00**
  - Minimum charge: 40 postcards cost 0.25 × 40 = £10.00, × 1.30 = £13.00, raised to **£15.00**
- **Benefit:** write the script once; the sales or ops team tunes it per product.
- **Fallback:** Test panel on WS Postcards (Default basket quantity 500): `Config: margin 0.3, minimumCharge 15, rushPercent 0.2` and `Line total: £71.50`. If the JSON has a typo, the script cannot run and the product falls back to its normal price: show that as the "check your JSON" moment.
