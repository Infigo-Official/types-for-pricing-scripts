// @ts-check
// Demo 1: price from cost, rounded the way a shop prices.
//
// Scenario: "We know what a job costs us. Add our 40% margin, show a price that
//            looks like a shop price, and never charge less than £10 for a line."
// Setup:    product "WS Markup Demo", product price £16.73 (used here as the cost).
//           No attributes, no ScriptConfig. Default quantity 1.
// Expected: quantity 1: 16.73 x 1.40 = 23.422, rounded up to £23.49.
//
// A pricing script returns the price of ONE unit. The platform multiplies it by
// the quantity to get the basket line total, so the £10 minimum is checked
// against unit price x quantity.

var MARGIN = 0.40;
var MIN_LINE_PRICE = 10.00;

// 23.42 -> 23.49, 23.60 -> 23.99. Works in whole pence to avoid decimal surprises.
function roundUpToPricePoint(amount) {
    var pence = Math.round(amount * 100);
    var pounds = Math.floor(pence / 100);
    if (pence % 100 <= 49) {
        return pounds + 0.49;
    }
    return pounds + 0.99;
}

function formatGbp(amount) {
    return '£' + amount.toFixed(2);
}

// Platform numbers arrive wrapped; Number() turns them into plain numbers.
var cost = Number(Item.Price);
var quantity = Math.max(1, Number(Item.Quantity));

var withMargin = cost * (1 + MARGIN);
var unitPrice = roundUpToPricePoint(withMargin);

if (unitPrice * quantity < MIN_LINE_PRICE) {
    // Spread the minimum over the units, rounded up to the penny.
    unitPrice = Math.ceil(MIN_LINE_PRICE * 100 / quantity) / 100;
}

debug('Cost ' + formatGbp(cost) + ' + ' + Math.round(MARGIN * 100) + '% margin = ' + formatGbp(withMargin));
debug('Rounded up to price point: ' + formatGbp(roundUpToPricePoint(withMargin)));
debug('Quantity ' + quantity + ', line ' + formatGbp(unitPrice * quantity) + ' (minimum ' + formatGbp(MIN_LINE_PRICE) + ')');
debug('Unit price returned: ' + formatGbp(unitPrice));

// @ts-ignore
return unitPrice;
