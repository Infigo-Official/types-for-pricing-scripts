// @ts-check
/*
 * CSV rate card with custom rules and a tier table
 *
 * Scenario: "Our estimator's price list is the truth, but outdoor banners need weatherproof
 *            finishing, and the price table on the product page has to match the basket."
 *
 * Setup:
 *   A banner product with this script assigned as its pricing script.
 *   Dropdown attributes: Material -> PVC 440gsm, Mesh 340gsm, Fabric 210gsm
 *                        Size     -> A1, A0, 2000x800, 3000x1000
 *   GlobalData file banner-ratecard.csv (../data/banner-ratecard.csv; columns Material, Size, MinQty, Setup, PricePerUnit).
 *   Tier prices on the product at 1, 5, 10 and 25 (any price; the script replaces them).
 *
 * Expected (price per banner):
 *   PVC 440gsm, 2000x800, qty 10:   23.04 x 1.10 = 25.344, + setup 15.00 / 10 = 1.50, = 26.84
 *   Fabric 210gsm, A0, qty 5:       23.40 (indoor, no surcharge) + 20.00 / 5 = 4.00, = 27.40
 *   Tier table, PVC 440gsm 2000x800: 1 = 46.68, 5 = 31.51, 10 = 26.84, 25 = 22.78
 */

var CSV_FILE = 'banner-ratecard.csv';
var OUTDOOR_MATERIALS = ['PVC 440gsm', 'Mesh 340gsm'];
var WEATHERPROOF_SURCHARGE = 0.10;

var material = String(Item.getAttributeValue('Material'));
var size = String(Item.getAttributeValue('Size'));

// Header row first, then every row for this Material + Size (one per quantity break).
var rows = Item.getRowsFromLookup(CSV_FILE, ['Material', 'Size'], [material, size]);

// CSV cells are platform strings: compare with ==, not indexOf.
function columnIndex(header, name) {
    for (var c = 0; c < header.length; c++) {
        if (header[c] == name) {
            return c;
        }
    }
    return -1;
}

function isOutdoor(name) {
    for (var i = 0; i < OUTDOOR_MATERIALS.length; i++) {
        if (OUTDOOR_MATERIALS[i] === name) {
            return true;
        }
    }
    return false;
}

// The row with the highest MinQty that is not above qty. Below the first break, use the first break.
function rowForQuantity(qty, qtyCol) {
    var best = null;
    var lowest = null;
    for (var r = 1; r < rows.length; r++) {
        var minQty = parseInt(String(rows[r][qtyCol]), 10);
        if (lowest === null || minQty < parseInt(String(lowest[qtyCol]), 10)) {
            lowest = rows[r];
        }
        if (minQty <= qty && (best === null || minQty > parseInt(String(best[qtyCol]), 10))) {
            best = rows[r];
        }
    }
    return best !== null ? best : lowest;
}

// Our own rule on top of the CSV: outdoor materials get weatherproof finishing.
function unitPrice(qty, cols) {
    qty = Number(qty);
    var row = rowForQuantity(qty, cols.minQty);
    var print = parseFloat(String(row[cols.price]));
    var setup = parseFloat(String(row[cols.setup]));

    if (isOutdoor(material)) {
        print = print * (1 + WEATHERPROOF_SURCHARGE);
    }

    var unit = print + setup / qty;
    return Math.round(unit * 100) / 100;
}

var price = Item.Price;

if (rows == null) {
    debug('CSV file ' + CSV_FILE + ' not found in GlobalData, using the product price ' + Item.Price);
} else if (rows.length < 2) {
    debug('No row in ' + CSV_FILE + ' for Material "' + material + '" and Size "' + size + '", using the product price ' + Item.Price);
} else {
    var cols = {
        minQty: columnIndex(rows[0], 'MinQty'),
        setup: columnIndex(rows[0], 'Setup'),
        price: columnIndex(rows[0], 'PricePerUnit')
    };
    debug(material + ', ' + size + ': ' + (rows.length - 1) + ' quantity breaks found, outdoor: ' + isOutdoor(material));

    if (Item.IsTierPriceMode) {
        // Product page tier table: one price per tier quantity, from the same CSV.
        var tiers = Item.PricingTiers;
        for (var t = 0; t < tiers.length; t++) {
            var tierPrice = unitPrice(tiers[t].Quantity, cols);
            debug('Tier ' + tiers[t].Quantity + ': ' + tierPrice.toFixed(2));
            setTierPrice(tiers[t].Quantity, tierPrice);
        }
        if (tiers.length > 0) {
            price = unitPrice(tiers[0].Quantity, cols);
        }
    } else {
        price = unitPrice(Item.Quantity, cols);
        debug('Quantity ' + Item.Quantity + ': ' + price.toFixed(2) + ' per banner');
    }
}

// @ts-ignore
return price;
