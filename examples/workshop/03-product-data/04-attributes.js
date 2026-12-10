// @ts-check
/*
 * Demo 4: Flyer configurator
 *
 * Scenario: "Our flyer price list lives in a spreadsheet, and the website can't follow it."
 *
 * Setup:
 *   Product WS Flyers, this script assigned as its pricing script.
 *   Dropdown attributes: Paper, Lamination, Sides, Turnaround (values below).
 *   Specification attribute BaseCostPer100 = 12 (the merchandiser changes it, not the script).
 *
 * Expected (500 flyers, 170gsm Silk, Gloss, Double, Express):
 *   (12 x 500 / 100 x 1.2 + 0.02 x 500) x 1.25 x 1.20 = 123.00 for the line
 *   At 1000 flyers Express is not charged: (144 + 20) x 1.25 = 205.00
 */

// The price list is data: change a number here and every price follows.
var PAPER_MULTIPLIER = {
    '130gsm Silk': 1.0,
    '170gsm Silk': 1.2,
    '350gsm Card': 1.6
};

var LAMINATION_PER_SHEET = {
    'None': 0.00,
    'Gloss': 0.02,
    'Soft Touch': 0.05
};

var SIDES_MULTIPLIER = {
    'Single': 1.0,
    'Double': 1.25
};

var EXPRESS_MULTIPLIER = 1.20;
var EXPRESS_ONLY_BELOW_QUANTITY = 1000;

var BASE_COST_SPECIFICATION = 'BaseCostPer100';
var FALLBACK_BASE_COST_PER_100 = 12.00;

// Attribute values arrive as wrapped objects, so String() turns them into a usable key.
function lookup(table, attributeName, fallback) {
    var choice = String(Item.getAttributeValue(attributeName));
    if (table.hasOwnProperty(choice)) {
        debug(attributeName + ': ' + choice + ' -> ' + table[choice]);
        return table[choice];
    }
    debug(attributeName + ': "' + choice + '" is not in the price list, using ' + fallback);
    return fallback;
}

function readSpecification(key) {
    for (var i = 0; i < Item.Specifications.length; i++) {
        var spec = Item.Specifications[i];
        if (spec.Key == key) {
            return parseFloat(String(spec.DefaultValue));
        }
    }
    return NaN;
}

var quantity = Item.Quantity > 0 ? Item.Quantity : 1;

var baseCostPer100 = readSpecification(BASE_COST_SPECIFICATION);
if (isNaN(baseCostPer100)) {
    debug('Specification ' + BASE_COST_SPECIFICATION + ' not found, using ' + FALLBACK_BASE_COST_PER_100);
    baseCostPer100 = FALLBACK_BASE_COST_PER_100;
}

var paper = lookup(PAPER_MULTIPLIER, 'Paper', 1.0);
var laminationPerSheet = lookup(LAMINATION_PER_SHEET, 'Lamination', 0);
var sides = lookup(SIDES_MULTIPLIER, 'Sides', 1.0);

var isExpress = String(Item.getAttributeValue('Turnaround')) === 'Express';
var turnaround = (isExpress && quantity < EXPRESS_ONLY_BELOW_QUANTITY) ? EXPRESS_MULTIPLIER : 1.0;

var printCost = baseCostPer100 * quantity / 100 * paper;
var laminationCost = laminationPerSheet * quantity;
var lineTotal = Math.round((printCost + laminationCost) * sides * turnaround * 100) / 100;

debug('Quantity ' + quantity + ', base cost per 100: ' + baseCostPer100);
debug('Express requested: ' + isExpress + ', multiplier used: ' + turnaround);
debug('Line total: ' + lineTotal.toFixed(2));

// The engine expects the price of one flyer; the basket multiplies it by the quantity.
var price = lineTotal / quantity;

// @ts-ignore
return price;
