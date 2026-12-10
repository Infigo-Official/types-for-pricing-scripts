# G6 talk track: checkout attribute, delivery and discount rule

### Demo 11: one language for every price on the order

**Opening line:** "Rush fees, delivery tables and trade promotions are usually three different admin screens with three different rule engines. Here they are one language you already know."

**Demo basket** (log in as `ws-retail@example.com`, mainland UK address, postcode `RH10 1HU`):

| Line | Price | Weight |
|---|---|---|
| WS Business Cards × 1000 | £80.00 | 1000 × 0.00272 kg = 2.72 kg |
| WS Trade Cards × 250 | £40.00 | 250 × 0.00272 kg = 0.68 kg |
| **Basket** | **£120.00** | **3.4 kg** |

#### Part A (2 min): Priority Production, `11a-checkout-priority.js`
- **Pain:** "Rush jobs cost us overtime, but a flat rush fee is too much on small orders and too little on big ones."
- **What we change:** a checkout attribute whose price is a script: 15% of the basket, minimum £15.
- **What to click:** Basket page, tick **Priority Production**. Then admin, Checkout Attributes, Priority Production, **Test**.
- **Expected:** not ticked: +£0.00. Ticked: 120.00 × 15% = **+£18.00** (above the £15 minimum). A £60 basket would pay the minimum, £15.00.
- **Point to make:** the script runs whether or not the box is ticked, so it reads the tick itself with `Session.getCheckoutAttributeValue`.
- **Fallback (Test panel):** `Custom script executed with result: 18`, then `Context: CheckoutAttribute, lines: 2`, `Subtotal: 120.00, ticked: true`, `Priority Production charge: 18.00`. The Test button uses the basket of the admin account you are logged in with.

#### Part B (2 min): delivery, `11b-shipping.js`
- **Pain:** "Our courier charges by weight and by postcode, and the delivery table never matches the invoice."
- **What we change:** one script prices the delivery option from the weight of every line and the delivery address.
- **What to click:** Checkout, delivery address, delivery method step. Change the postcode and go back to the delivery step.
- **Expected:** 3.4 kg to `RH10 1HU`: 4.95 + 2 extra kg (3.4 − 2 = 1.4, rounded up) × 1.50 = **£7.95**. Same parcel to `KW15 1AB` (Orkney): 7.95 + 10.00 = **£17.95**, with "Includes £10.00 remote area surcharge" under the option. Same parcel to Ireland: 12.50 + 4 kg × 3.00 = **£24.50**.
- **Point to make:** the UK is `GB` in the ISO code, not `UK`. Line weight is per copy, so multiply by quantity. A booklet from demo 6 adds whatever weight its script wrote.
- **Fallback:** there is no Test button. With the plugin's `VerboseLoggingEnabled` box ticked, it writes the `debug` lines to System → Log: `Weight: 3.4 kg, country: GB, postcode area: RH`, `Delivery: 7.95`.

#### Part C (2 min): trade bundle discount, `11c-discount-rule.js`
- **Pain:** "Trade gets 5% off bundles, but only trade, and only bundles. Our discount screen can't express that."
- **What we change:** a discount requirement that is a script returning `true` or `false`.
- **What to click:** log in as `ws-trade@example.com`, add WS Banner 2000 × 800 mm with eyelets, quantity 3, open the basket. Change the quantity to 2.
- **Expected:** Trade, 3 banners: 3 × 37.20 = 111.60, minus 5% (5.58) = **£106.02**. Trade, 2 banners: **£74.40**, no discount. Retail, 3 banners: **£111.60**, no discount.
- **Point to make:** a discount script sees the product line it is checking (`Item`): customer roles and quantity, but not the rest of the basket.
- **Fallback:** a discount script has no Test button and its `debug` lines are not shown. Show the basket lines above as screenshots.

**Order total for the demo basket, Priority ticked, UK mainland:** 120.00 + 18.00 + 7.95 = **£145.95** before tax.

This assumes the store's handling fees are 0 (Admin > Configuration > Settings > Order Settings > "Processing and Handling fee"). With fees switched on (Job Handling £2 per line, Product Handling £3 per product, Order Processing 1% of the subtotal), the total is 145.95 + 4.00 + 6.00 + 1.38 = **£157.33**. Pricing scripts cannot see these fees: the platform adds them after the scripts run.

**Watch out:** the remote-area surcharge text only shows as a tooltip on the (i) icon of the WS Standard delivery option. Other delivery providers (First Class, 2nd Class, Standard, Premium) are listed above it: pick "WS Standard delivery".

- **Benefit:** rush fees, delivery and promotions follow the same rules your product prices do, written once in one language.
