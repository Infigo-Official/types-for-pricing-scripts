// @ts-check
/*
 * Large format priced per m²
 *
 * Scenario: "Our signage team prices banners on paper: area times rate, plus eyelets, with a minimum."
 *
 * Setup:
 *   A banner product with this script assigned as its pricing script.
 *   Text box attributes: Width (mm), Height (mm).
 *   Dropdown attribute: Eyelets -> None, Every 50cm.
 *
 * Expected (price per banner):
 *   2000 x 800 mm with eyelets: 1.6 m² x 18 = 28.80, plus 5.6 m x 1.50 = 8.40, total 37.20
 *   500 x 300 mm with eyelets: 2.70 + 2.40 = 5.10, so the minimum applies: 25.00
 */

var RATE_PER_M2 = 18.00;
var EYELETS_PER_METRE = 1.50;
var MINIMUM_CHARGE = 25.00;

// The shop's paper formula as one function. buyer-messages.js reuses it unchanged.
function bannerPrice(widthMm, heightMm, eyelets) {
    var widthM = widthMm / 1000;
    var heightM = heightMm / 1000;

    var areaCost = widthM * heightM * RATE_PER_M2;
    var eyeletCost = eyelets ? 2 * (widthM + heightM) * EYELETS_PER_METRE : 0;

    var total = Math.max(areaCost + eyeletCost, MINIMUM_CHARGE);
    return Math.round(total * 100) / 100;
}

// Text boxes can be empty or hold "abc": only accept a positive number.
function readMillimetres(attributeName) {
    var value = parseFloat(String(Item.getAttributeValue(attributeName)));
    return (isNaN(value) || value <= 0) ? 0 : value;
}

var width = readMillimetres('Width');
var height = readMillimetres('Height');
var eyeletsChoice = String(Item.getAttributeValue('Eyelets'));
var withEyelets = eyeletsChoice !== '' && eyeletsChoice !== 'None';

var price = MINIMUM_CHARGE;
if (width === 0 || height === 0) {
    debug('Width or height missing or not a number, showing the minimum charge');
} else {
    price = bannerPrice(width, height, withEyelets);
}

debug('Size ' + width + ' x ' + height + ' mm, eyelets: ' + withEyelets);
debug('Price per banner: ' + price.toFixed(2));

// @ts-ignore
return price;
