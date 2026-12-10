# G6 storefront setup: checkout attribute, delivery and discount rule

Menu names are the English admin labels. The controller and action are in brackets, in case a label differs on the storefront.

## 1. What each script can see

| Script | Where it is attached | Global it gets | Must return |
|---|---|---|---|
| 11a Priority Production | checkout attribute | `Session` only | a number: the attribute's price (0 = no charge) |
| 11b Delivery | Shipping.CustomScript plugin | `CheckoutItem` only | a number: the rate for one delivery option, or `null` to hide the option |
| 11c Trade bundle | discount requirement | `Item` (the product line being checked) | `true` or `false` |

`HelperMethods`, `debug`, `alert` and the other global functions work in all three.

## 2. Shared data

1. **Weight unit is kg.** Open `/Admin/Measure/Weights` (there is no menu entry). The primary weight must be kilograms, because 11b reads weights as kg.
2. **Product weights.** Catalogue → Products. On the variant of **WS Business Cards** and of **WS Trade Cards**, set Weight to `0.00272` (kg per card). 1,250 cards then weigh 3.4 kg.
3. **Trade role.** Customers → Customer Roles (`CustomerRole/List`). The role's **system name** must be `Trade`: scripts read system names. `ws-trade@example.com` holds it.
4. **Your admin basket.** The checkout attribute Test button runs against the basket of the admin account you are logged in with. Put the demo basket (WS Business Cards × 1000, WS Trade Cards × 250) in that basket and tick Priority Production on the basket page.

## 3. Checkout attribute: Priority Production (11a)

1. Catalogue → Pricing Scripts (`CustomScript/Index`). Add a pricing script named `WS Priority Production`, paste `11a-checkout-priority.js`, save. It must be enabled.
2. Catalogue → Attributes → Checkout Attributes (`CheckoutAttribute/List`) → Add new.
   - Name: `Priority Production`
   - Control type: `Checkboxes`
   - Required: off
   - Save and continue editing.
3. On the Values tab, add one value: Name `Yes`, Price adjustment `0`, Weight adjustment `0`.
4. In **Attach a price script**, choose `WS Priority Production`. Leave **Pricing script configuration** empty. Save.
5. The **Test** button appears under the script choice once it is saved (`CheckoutAttribute/TestCustomScript`). Expected result with the demo basket ticked: `18`.

Why the script reads the tick: the basket page saves every checkbox attribute, ticked or not, so the attribute's script runs either way. The script returns 0 unless `Session.getCheckoutAttributeValue('Priority Production')` has a value.

## 4. Delivery: Shipping.CustomScript (11b)

1. Configuration → Delivery → Delivery Computation (`Shipping/Providers`). Find **Shipping by custom script** (system name `Shipping.CustomScript`), tick **Is active**, then **Configure** (`CustomScriptShipping/Configure`).
2. Fill in:
   - `Script`: paste `11b-shipping.js`.
   - `ScriptConfiguration`: empty.
   - `AvailableShippingOptions`: one line, `Name|Code`:
     ```
     WS Standard delivery|WSSTD
     ```
     The script runs once for each line. `CheckoutItem.Mode` is `Shipping.CustomScript.WSSTD`.
   - `Configuration`: empty.
   - `VerboseLoggingEnabled`: tick for the rehearsal. The `debug` lines then go to System → Log. The platform switches this off again after 24 hours.
3. Save. To avoid confusing totals in the demo, deactivate other delivery providers on the workshop storefront or note which option to pick.
4. `alert(...)` text from the script appears under the delivery option, which is how the remote area surcharge is explained to the buyer.

**Why the "free UK delivery over £150" rule was replaced.** The plan priced free delivery from the basket subtotal. In this context each line's `FinalPrice` is the catalogue price × quantity, not the price the product's pricing script produced, so the subtotal would be wrong for every scripted WS product. The script instead adds a £10.00 surcharge for remote UK postcode areas (HS, ZE, KW, IV, BT), which it can see from the address. If free delivery over £150 is wanted, use the platform's **Free delivery over 'X'** setting under Configuration → Settings → Delivery Settings (`Setting/Shipping`). It applies to every country, not only the UK.

## 5. Discount: Trade bundle 5% (11c)

1. Promotions → Discounts (`Discount/List`) → Add new.
   - Name: `Trade bundle 5%`
   - Discount type: **Assigned to order product variants directly**
   - Use percentage: on. Discount percentage: `5`.
   - Save and continue editing.
2. Requirements → Discount requirement type: **Custom Script** (system name `DiscountRequirement.CustomScript`). Paste `11c-discount-rule.js` in the Script box, leave Configuration empty, press the requirement's own **Save** (`DiscountRulesCustomScript/Configure`).
3. Catalogue → Products → **WS Banner** → its variant → **Discounts** tab. Tick `Trade bundle 5%` and save.

**Why the rule counts banners, not basket lines.** The plan was "Trade and 3 or more basket lines" on an order subtotal discount. That cannot work:
- For order-level discount types (order subtotal, order total, delivery, categories, SKUs) the script gets `Item = null`, so it cannot see the customer at all.
- For product discounts the script gets the line being priced, but `Item.CartItems` / `Item.OtherOrderItems` are always empty in this context, so it cannot count the other lines.

So the bundle is 3 or more of one product on one line. The banner is used because 5% of £37.20 is a whole number of pence (£1.86), so the basket shows exact numbers.

There is no Test button for discount requirements and `debug` output is not shown. If the script throws or returns something other than true or false, the discount is skipped and the error goes to System → Log.
