// @ts-check
/*
 * Tell the buyer why: alert, warning and debug messages
 *
 * Scenario: "A small banner costs £25 and nothing on the page says why, so buyers leave the basket."
 *
 * Setup:
 *   A banner product with this script (banner-area.js plus buyer and staff messages).
 *   Text box attributes: Width (mm), Height (mm).
 *   Dropdown attribute: Eyelets -> None, Every 50cm (required, Every 50cm pre-selected).
 *
 * Expected (price per banner, with eyelets):
 *   2000 x 800 mm:  1.6 m² x 18 = 28.80, plus 5.6 m x 1.50 = 8.40, total 37.20. No buyer message.
 *   500 x 300 mm:   2.70 + 2.40 = 5.10, so the minimum applies: 25.00.
 *                   Basket shows "Minimum charge of £25 applied".
 *   3500 x 800 mm:  2.8 m² x 18 = 50.40, plus 8.6 m x 1.50 = 12.90, total 63.30.
 *                   Product page shows "Banners over 3 m are made in two parts".
 *   Admin Test panel: it sends no text box values, so the script prices the sample size 2000 x 800: 37.20.
 */

var RATE_PER_M2 = 18.00;
var EYELETS_PER_METRE = 1.50;
var MINIMUM_CHARGE = 25.00;
var TWO_PART_WIDTH_MM = 3000;
var SAMPLE_WIDTH_MM = 2000;
var SAMPLE_HEIGHT_MM = 800;

// Text boxes can be empty or hold "abc": only accept a positive number.
function readMillimetres(attributeName) {
    var value = parseFloat(String(Item.getAttributeValue(attributeName)));
    return (isNaN(value) || value <= 0) ? 0 : value;
}

var width = readMillimetres('Width');
var height = readMillimetres('Height');
if (width === 0 || height === 0) {
    debug('No size entered, pricing the sample size', Constants.MessageArea.AdminArea);
    width = SAMPLE_WIDTH_MM;
    height = SAMPLE_HEIGHT_MM;
}

var eyeletsChoice = String(Item.getAttributeValue('Eyelets'));
var withEyelets = eyeletsChoice !== '' && eyeletsChoice !== 'None';

var area = (width / 1000) * (height / 1000);
var perimeter = 2 * (width / 1000 + height / 1000);
var subtotal = area * RATE_PER_M2 + (withEyelets ? perimeter * EYELETS_PER_METRE : 0);

var price = subtotal;
var rule = withEyelets ? 'area + eyelets' : 'area only';

// Buyer: explain the jump in the basket, where they decide.
if (subtotal < MINIMUM_CHARGE) {
    price = MINIMUM_CHARGE;
    rule = 'minimum charge';
    alert('Minimum charge of £' + MINIMUM_CHARGE + ' applied', Constants.MessageArea.Basket);
}

// Buyer: set expectations on the product page, before they order.
if (width > TWO_PART_WIDTH_MM) {
    warning('Banners over 3 m are made in two parts', Constants.MessageArea.ProductDetails);
}

price = Math.round(price * 100) / 100;

// Staff only: the admin Test panel shows these lines, buyers never do.
debug('Size ' + width + ' x ' + height + ' mm, eyelets: ' + eyeletsChoice, Constants.MessageArea.AdminArea);
debug('Area ' + area.toFixed(2) + ' m², perimeter ' + perimeter.toFixed(2) + ' m, rule: ' + rule, Constants.MessageArea.AdminArea);
debug('Price per banner: ' + price.toFixed(2), Constants.MessageArea.AdminArea);

// @ts-ignore
return price;
