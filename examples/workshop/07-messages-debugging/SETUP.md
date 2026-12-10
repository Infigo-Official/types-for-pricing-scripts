# G7 storefront setup

## Demo 12: WS Banner with messages
Reuse the WS Banner product from Demo 5 (see `03-product-data\SETUP.md`). No new product or attributes.

1. Catalogue > Pricing Scripts > Add new: name `WS 12 Messages`, paste `12-messages.js` exactly as it is, Save.
2. Open the **WS Banner** product. Change its pricing script from the Demo 5 script to `WS 12 Messages`. Save.
3. On the `Eyelets` attribute, tick **Is pre-selected** on the value `Every 50cm`.
   The admin Test panel only sends dropdown values that are pre-selected (or the first value of a required dropdown). Without this, Test runs with `None` and shows 28.80 instead of 37.20. Demo 5 is not affected on the storefront.
4. Check before the workshop:
   - Product page, Width 3500, Height 800: £63.30 and "Banners over 3 m are made in two parts".
   - Width 500, Height 300, add to basket: £25.00, and the basket line shows "Minimum charge of £25 applied" under the unit price.
   - Admin product page, **Test**: the output in `TALK-TRACK.md`.
5. After the workshop, switch WS Banner back to the Demo 5 script if you want Demo 5 to run again.

Nothing else is needed. Staff-only `debug` lines use the admin location, so they show in the Test panel whatever the catalog settings say.

## Demo 13: When it goes wrong
Any product with Specifications works. The cards use **WS Flyers** because it has the `BaseCostPer100` specification and no `Finish` specification, which is what makes the planted bug fail.

1. Catalogue > Pricing Scripts > Add new: name `WS 13 Debugging`, paste `13-debugging.js`, Save.
2. Open **WS Flyers**, set its pricing script to `WS 13 Debugging`, Save. Press **Test**.
3. Keep the script editor open in a second tab, so you can un-comment line 28, Save, and press Test again on the product.
4. After the demo, set WS Flyers back to its Demo 4 script and put the comment back on line 28.

- The product must have no ScriptConfig JSON, or the line number in the error moves (see the card).
- The CM setting `Legacy:TrustedToJsonInPricingScripts` must be true (the default). If it is false, every `Item.ToJson` call prints a ReflectionPermission error instead of the JSON.
