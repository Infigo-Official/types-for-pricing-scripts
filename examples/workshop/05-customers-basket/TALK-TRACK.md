# G5 talk track: who is buying, and what else is in the basket

Prices are worked from `data\workshop-prices.md`, Demo 2 tiers, interpolated: 500 cards = £55, 1000 cards = £80, so each card between 500 and 1000 adds £25 / 500 = £0.05 to the pack total. The script returns a price per card. The basket multiplies it by the quantity.

### Switching customers live
Use impersonation, so you never log out of admin:
1. Admin > Customers > Customers, open the customer, tab **Place order (Impersonate)**, button **Place order**.
2. The storefront opens as that customer, with "Impersonated as ..." in the header.
3. Click **finish impersonated session** in the header, then impersonate the next customer.

Your admin role needs the "Allow Customer Impersonation" permission. If impersonation is blocked, use three browser profiles (or private windows), each logged in as one customer. Log them in before the session starts.

### Demo 9: Trade, retail and the corporate account
- **Pain:** "Trade resellers get a separate storefront or a spreadsheet of overrides today, and the corporate client negotiated a contract rate that someone types in by hand."
- **What we change:** one script on WS Trade Cards. Contract beats trade, and trade beats retail.
- **What to click:** impersonate each customer in turn and open WS Trade Cards at 500.
- **Expected (500 cards):**
  - ws-retail: £0.11 each, line **£55.00**
  - ws-trade: £0.11 × 0.80 = £0.088, which the store rounds to **£0.09** before multiplying: line **£45.00**
  - ws-marketing: contract £0.09, line **£45.00**
  - Trade and the contract land on the same £0.09 at this quantity. To show three different prices, use 1000 cards: retail £0.08 (£80.00), trade £0.064 → **£0.06** (£60.00), marketing **£0.09** (£90.00). That also makes the point that a contract rate can be worse than trade at volume.
- **Benefit:** one product and one script serve every kind of buyer.
- **Fallback:** admin Test runs as you, so it shows retail: `Custom script executed with result: 0.11` and `Rule applied: retail: no contract and no trade role`. To show the trade path, set `TRADE_ROLE = 'Administrators'`, press Test, and the result is 0.088.

### Demo 10: Mix-and-match volume discount
- **Pain:** "Buyers split one order across several designs and miss the volume break."
- **What we change:** the script adds up every WS Business Cards - Mix line in the basket. At 2000 cards or more, each line gets 10% off.
- **What to click:** as ws-retail, add Design A, B and C at 600 each. Open the basket. Change one line to 800 and update.
- **Expected:**
  - 3 × 600 = 1800 cards: £60.00 per line (55 + 100 × 0.05), £180.00 in total. Each line shows "Add 200 more cards to unlock 10% off".
  - One line at 800 = 2000 cards: 600 lines £0.10 × 0.9 = £0.09, **£54.00** each. 800 line (55 + 300 × 0.05) / 800 × 0.9 = £0.07875, rounded by the store to **£0.08**: **£64.00**. Total **£172.00**, and the message is gone.
- **Benefit:** rewards bigger orders without discount codes.
- **Fallback:** admin Test at the default 600 shows `Add 1400 more cards to unlock 10% off` and result 0.1. Set `THRESHOLD = 600`, press Test, and the result is 0.09.
- **If asked:** 2000 cards cost £8 less than 1800. That is how a threshold discount works. Demo 2's interpolation can smooth it if the shop prefers.
