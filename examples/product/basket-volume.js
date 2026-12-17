// @ts-check
/*
 * Mix-and-match volume discount across basket lines
 *
 * Scenario: "Buyers split one order across several designs and miss the
 *            volume break, so reward the whole basket, not each line."
 *
 * Setup:
 *   - A business card product with attribute "Design" (Design A, B, C).
 *   - This script is assigned to that product only.
 *
 * Expected:
 *   - 3 designs x 600 = 1800 cards: £60.00 per line, basket says
 *     "Add 200 more cards to unlock 10% off".
 *   - Change one line to 800 = 2000 cards: 10% off every line,
 *     £54.00 + £54.00 + £63.00.
 */

var THRESHOLD = 2000;
var DISCOUNT = 0.10;

// Business-card tiers (as in quantity-breaks.js): pack total / quantity = price per card.
var TIERS = [
    { Quantity: 100, Price: 25 / 100, CustomerRole: '' },
    { Quantity: 250, Price: 40 / 250, CustomerRole: '' },
    { Quantity: 500, Price: 55 / 500, CustomerRole: '' },
    { Quantity: 1000, Price: 80 / 1000, CustomerRole: '' }
];

// Item.CartItems holds the basket lines that use this script. When this line is
// already in the basket it is in the list too, at Item.CartItemIndex, so skip it.
function basketQuantity() {
    var total = Item.Quantity;
    var lines = Item.CartItems;
    for (var i = 0; i < lines.length; i++) {
        if (i != Item.CartItemIndex && lines[i].ProductId == Item.ProductId) {
            total += lines[i].Quantity;
        }
    }
    return total;
}

var price = HelperMethods.InterpolatePrice(Item.Quantity, TIERS);
var total = basketQuantity();

debug('This line: ' + Item.Quantity + ' cards, basket total: ' + total + ' cards');
debug('This line is ' + (Item.CartItemIndex >= 0 ? 'already in the basket' : 'not in the basket yet'));

if (total >= THRESHOLD) {
    price = price * (1 - DISCOUNT);
    debug('Threshold ' + THRESHOLD + ' reached: 10% off this line');
} else {
    alert('Add ' + (THRESHOLD - total) + ' more cards to unlock 10% off', Constants.MessageArea.Basket);
    debug('Below threshold: ' + (THRESHOLD - total) + ' cards to go');
}

debug('Per card: ' + price.toFixed(4) + ', line total: ' + (price * Item.Quantity).toFixed(2));

// @ts-ignore
return price;
