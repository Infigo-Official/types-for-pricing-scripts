// @ts-check
// Margins and surcharges from the product's ScriptConfig, not the code.
//
// Scenario: "The pack prices are what a job costs us. Sales sets the margin,
//            the minimum charge and the rush surcharge for each product,
//            without asking a developer."
// Setup:    two products, for example Postcards and Letterheads, both with this script.
//           Attribute "Turnaround": Standard, Rush.
//           Pricing script configuration (ScriptConfig JSON):
//             Postcards:   config-margins.postcards.json   (margin 0.30)
//             Letterheads: config-margins.letterheads.json (margin 0.45)
// Expected: 500 postcards, Standard: 55 x 1.30 = £71.50; Rush: x 1.20 = £85.80.
//           500 letterheads, Standard: 55 x 1.45 = £79.75; Rush: x 1.20 = £95.70.
//
// The script returns the price of ONE item. The platform multiplies it by the
// quantity to get the basket line total.

// Used only when a key is missing from the product's ScriptConfig.
var DEFAULT_MARGIN = 0.30;
var DEFAULT_MINIMUM_CHARGE = 15;
var DEFAULT_RUSH_PERCENT = 0.20;

// Cost to us: quantity -> total cost for that many items.
var COST_PACKS = [
    { quantity: 100, total: 25 },
    { quantity: 250, total: 40 },
    { quantity: 500, total: 55 },
    { quantity: 1000, total: 80 }
];

function formatGbp(amount) {
    return '£' + amount.toFixed(2);
}

function packsToTiers(packs) {
    var tiers = [];
    for (var i = 0; i < packs.length; i++) {
        tiers.push({ Quantity: packs[i].quantity, Price: packs[i].total / packs[i].quantity, CustomerRole: '' });
    }
    return tiers;
}

// Reads a number from the config, or the fallback when the key is missing or not a number.
function readNumber(config, key, fallback) {
    var value = Number(config[key]);
    if (config[key] == null || isNaN(value)) {
        return fallback;
    }
    return value;
}

var config = Configuration.ScriptConfig() || {};
var margin = readNumber(config, 'margin', DEFAULT_MARGIN);
var minimumCharge = readNumber(config, 'minimumCharge', DEFAULT_MINIMUM_CHARGE);
var rushPercent = readNumber(config, 'rushPercent', DEFAULT_RUSH_PERCENT);

var quantity = Math.max(1, Number(Item.Quantity));
var isRush = Item.getAttributeValue('Turnaround') == 'Rush';

var cost = HelperMethods.InterpolatePrice(quantity, packsToTiers(COST_PACKS)) * quantity;
var price = cost * (1 + margin);
if (isRush) {
    price = price * (1 + rushPercent);
}
price = Math.max(price, minimumCharge);

var lineTotal = Math.round(price * 100) / 100;

debug('Config: margin ' + margin + ', minimumCharge ' + minimumCharge + ', rushPercent ' + rushPercent);
debug('Quantity ' + quantity + ', cost ' + formatGbp(cost) + (isRush ? ', Rush' : ', Standard'));
debug('Line total: ' + formatGbp(lineTotal));

// @ts-ignore
return lineTotal / quantity;
