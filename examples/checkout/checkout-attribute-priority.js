// @ts-check
// Scenario: "Rush jobs jump the queue, so Priority Production costs 15% of the basket, never less than £15."
// Setup: checkout attribute "Priority Production", control type Checkboxes, one value "Yes" with price adjustment 0.
//        Select this script as the attribute's pricing script. The script runs whether or not the box is ticked,
//        so it reads the tick itself. Globals in this context: Session only (no Item, no CheckoutItem).
// Expected: basket subtotal £120.00, ticked -> 15% = £18.00 (above the £15 minimum). Not ticked -> £0.00.

var ATTRIBUTE_NAME = 'Priority Production';
var PRIORITY_RATE = 0.15;
var MINIMUM_CHARGE = 15.00;

var price = 0;

if (typeof Session != 'undefined') {
    var ticked = String(Session.getCheckoutAttributeValue(ATTRIBUTE_NAME)) != '';

    // FinalPrice here is the line total after discounts, as the basket shows it.
    var subtotal = 0;
    for (var i = 0; i < Session.CartItems.length; i++) {
        subtotal += Session.CartItems[i].FinalPrice;
    }

    if (ticked && subtotal > 0) {
        price = Math.max(subtotal * PRIORITY_RATE, MINIMUM_CHARGE);
        price = Math.round(price * 100) / 100;
    }

    debug('Context: ' + Session.ScriptContext + ', lines: ' + Session.CartItems.length);
    debug('Subtotal: ' + subtotal.toFixed(2) + ', ticked: ' + ticked);
}

debug('Priority Production charge: ' + price.toFixed(2));

// @ts-ignore
return price;
