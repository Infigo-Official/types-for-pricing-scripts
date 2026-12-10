// @ts-check
// Quantity breaks: stepped packs or a smooth curve.
//
// Scenario: "Our business cards come in packs: 100 for £25, 250 for £40,
//            500 for £55, 1000 for £80. Buyers can type any quantity."
// Setup:    a business card product, no attributes, no ScriptConfig.
//           Quantity box accepts any quantity (no allowed-quantities list).
// Expected: MODE 'stepped': 499 cards = £79.84, 500 cards = £55.00 (the cliff).
//           MODE 'curve':   499 cards = £54.94, 500 cards = £55.00.
//
// The script returns the price of ONE card. The platform multiplies it by the
// quantity to get the basket line total.

var MODE = 'stepped'; // or 'curve'

// Pack prices: quantity -> total price for that many cards.
var PACKS = [
    { quantity: 100, total: 25 },
    { quantity: 250, total: 40 },
    { quantity: 500, total: 55 },
    { quantity: 1000, total: 80 }
];

function formatGbp(amount) {
    return '£' + amount.toFixed(2);
}

// The helpers work with a price per card, so turn each pack total into one.
function packsToTiers(packs) {
    var tiers = [];
    for (var i = 0; i < packs.length; i++) {
        tiers.push({ Quantity: packs[i].quantity, Price: packs[i].total / packs[i].quantity, CustomerRole: '' });
    }
    return tiers;
}

var quantity = Math.max(1, Number(Item.Quantity));
var tiers = packsToTiers(PACKS);
var pricePerCard;

if (MODE == 'curve') {
    // Straight line between the pack totals either side of the quantity.
    pricePerCard = HelperMethods.InterpolatePrice(quantity, tiers);
} else {
    // The pack at or below the quantity sets the price per card.
    var tier = HelperMethods.FindTier(quantity, tiers);
    if (tier == null) {
        tier = tiers[0]; // below the smallest pack: use the smallest pack's rate
    }
    pricePerCard = tier.Price;
}

var lineTotal = Math.round(pricePerCard * quantity * 100) / 100;

debug('Mode: ' + MODE + ', quantity: ' + quantity);
debug('Price per card: ' + pricePerCard.toFixed(4));
debug('Line total: ' + formatGbp(lineTotal));

// @ts-ignore
return lineTotal / quantity;
