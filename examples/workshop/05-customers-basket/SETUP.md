# G5 storefront setup (Demos 9 and 10)

Names match `data\naming.md`.

## Role and department
- [ ] Customer role **Trade**, with system name `Trade`. Scripts read the system name, not the display name.
- [ ] Department **Marketing** with cost code `MKT` (Configuration > Departments).

## Customers
| Account | Roles | Department |
|---|---|---|
| ws-retail@example.com | Registered | none |
| ws-trade@example.com | Registered, Trade | none |
| ws-marketing@example.com | Registered | Marketing |

- [ ] Give each one a password you know, in case impersonation is not available.
- [ ] Empty each customer's basket **and wishlist** before the session. The basket count in Demo 10 also picks up wishlist lines of the same product.
- [ ] Your admin account can impersonate customers (permission "Allow Customer Impersonation").

## Products
- [ ] **WS Trade Cards**: simple product, no attributes, quantity box allows any quantity. Default basket quantity **500**. Assign `09-roles-departments.js`.
- [ ] **WS Business Cards - Mix**: simple product, attribute `Design` (drop-down: Design A, Design B, Design C). Quantity box allows any quantity. Default basket quantity **600**. Assign `10-basket-volume.js` to this product only.

The admin Test button prices the default basket quantity, which is why these defaults matter.

## Settings
- [ ] Catalog setting **"Include basket on pricing scripts calculation in catalogue pages"** is on (default on). Without it the product page cannot see the basket. The basket page itself always can.
- [ ] Order setting "Round Price during calculation" is off (default off). If it is on, a per-card price like £0.088 is rounded and the line totals change.
- [ ] `Legacy:AddSessionItemToProductPricingScripts` is `true` (default `true`). These two scripts do not use `Session`, but other demos do.
