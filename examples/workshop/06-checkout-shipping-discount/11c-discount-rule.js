// @ts-check
// Scenario: "Trade accounts get 5% off when they order a bundle of 3 or more banners on one line."
// Setup: discount "Trade bundle 5%", type "Assigned to order product variants directly", 5%,
//        requirement "Custom Script" with this script. Tick the discount on the WS Banner variant (Discounts tab).
//        Globals in this context: Item = the product line being priced. Item is null for order-level discount
//        types, and Item.CartItems is always empty here, so the rule cannot count basket lines.
//        Return true or false only; anything else counts as false.
// Expected: Trade customer, 3 banners at £37.20 -> true, line £111.60 - 5% = £106.02.
//           Trade customer, 2 banners -> false, line stays £74.40. Retail customer, 3 banners -> false, £111.60.

var TRADE_ROLE = 'Trade';
var MINIMUM_QUANTITY = 3;

var isTrade = false;
var quantity = 0;

if (Item != null) {
    isTrade = HelperMethods.Contains(Item.CustomerRoles, TRADE_ROLE);
    quantity = Item.Quantity;
}

var qualifies = isTrade && quantity >= MINIMUM_QUANTITY;

debug('Trade: ' + isTrade + ', quantity: ' + quantity + ', discount applies: ' + qualifies);

// @ts-ignore
return qualifies;
