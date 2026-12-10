# Close: storefront setup

Needs Demo 8 working first: **WS Rate Card Banner Plus** with `08-csv-lookup.js` and `banner-ratecard.csv` in GlobalData (see `04-rate-card\SETUP.md`).

1. Note the product id of WS Rate Card Banner Plus (the number in its admin edit URL). Put it in `PRODUCT_ID` at the top of `close-getprice.megascript.js`.
2. Configuration > MegaScripts > MegaScripts Management: add a script, paste `close-getprice.megascript.js`.
3. Configuration > MegaScripts > MegaScripts Instances: add an instance named exactly `WS GetPrice Quote` that uses that script.
   - Tick **Via API**.
   - **Customer role:** Administrators (so only a logged-in admin can call it).
   - Save. The page now shows the **Trigger URL**. Copy it.
4. Log in to the storefront as an admin in the browser you will present from. Open the trigger URL with `?material=PVC%20440gsm&size=2000x800&quantity=10` and check for `"unitPrice": 26.84`.
5. Check the product page shows £26.84 for the same choices and quantity 10.
