// @ts-check
/*
 * Booklet priced from the uploaded PDF
 *
 * Scenario: "Every booklet is quoted by hand after upload, and wrong artwork is found in production."
 *
 * Setup:
 *   A booklet product with this script assigned as its pricing script. Product price £1.12
 *   (shown until a file is uploaded).
 *   File upload attribute: Artwork (PDF).
 *   Dropdown attribute: Binding -> Saddle Stitch, Perfect Bound.
 *
 * Expected (price per copy, Saddle Stitch):
 *   12 pages A4: 12 x 0.06 + 0.40 = 1.12
 *   14 pages A4: 1.24, plus an alert (not a multiple of 4)
 *   24 pages A5: 1.84, plus a warning (not A4)
 *   Sample files: ../data/sample-pdfs/
 */

var PRICE_PER_PAGE = 0.06;

var BINDING_PER_COPY = {
    'Saddle Stitch': 0.40,
    'Perfect Bound': 1.20
};

var EXPECTED_WIDTH_MM = 210;
var EXPECTED_HEIGHT_MM = 297;
var SIZE_TOLERANCE_MM = 2;

var GRAMS_PER_SHEET = 5;      // 80gsm A4, one sheet = 2 pages
var STORE_UNITS_PER_GRAM = 0.001; // Item.Weight is in the store's weight unit: kg here

var MM_PER_POINT = 25.4 / 72; // PDF page sizes arrive in points

// getFileInfo wants the attribute's Id, not its name.
function findAttributeId(name) {
    for (var i = 0; i < Item.Attributes.length; i++) {
        if (Item.Attributes[i].Key == name) {
            return String(Item.Attributes[i].Id);
        }
    }
    return null;
}

function isA4(page) {
    var shortSide = Math.min(page.Width, page.Height) * MM_PER_POINT;
    var longSide = Math.max(page.Width, page.Height) * MM_PER_POINT;
    return Math.abs(shortSide - EXPECTED_WIDTH_MM) <= SIZE_TOLERANCE_MM &&
           Math.abs(longSide - EXPECTED_HEIGHT_MM) <= SIZE_TOLERANCE_MM;
}

// Everything the artwork tells us: price, buyer checks and the weight write-back.
function priceFromArtwork(file) {
    var pages = file.NumberOfPages;
    var binding = String(Item.getAttributeValue('Binding'));
    var bindingCost = BINDING_PER_COPY.hasOwnProperty(binding) ? BINDING_PER_COPY[binding] : 0;

    if (binding === 'Saddle Stitch' && pages % 4 !== 0) {
        alert('Saddle stitch needs a page count that is a multiple of 4. Your file has ' + pages + ' pages.');
    }

    var wrongSizePages = 0;
    var sizes = file.Dimensions != null ? file.Dimensions : [];
    for (var i = 0; i < sizes.length; i++) {
        if (!isA4(sizes[i])) {
            wrongSizePages++;
        }
    }
    if (wrongSizePages > 0) {
        warning(wrongSizePages + ' of ' + pages + ' pages are not A4 (210 x 297 mm). Please check your artwork.');
    }

    // Write-back: shipping uses the real weight. Only possible once a job exists (basket, not product page).
    var sheets = Math.ceil(pages / 2);
    if (Item.CanSetJobProperties) {
        Item.Weight = sheets * GRAMS_PER_SHEET * STORE_UNITS_PER_GRAM;
    }

    debug('Pages: ' + pages + ', binding: ' + binding + ' (' + bindingCost + ')');
    debug('Weight per copy: ' + (sheets * GRAMS_PER_SHEET) + ' g, written back: ' + Item.CanSetJobProperties);

    return Math.round((pages * PRICE_PER_PAGE + bindingCost) * 100) / 100;
}

var artworkId = findAttributeId('Artwork');
var file = artworkId != null ? Item.getFileInfo(artworkId, true) : null;

var price = Item.Price;
if (file == null || file.NumberOfPages <= 0) {
    debug('No artwork uploaded yet (or no pages read), showing the product price');
    if (file != null && file.Error != null) {
        debug('File error: ' + file.Error);
    }
} else {
    price = priceFromArtwork(file);
}

debug('Price per copy: ' + price.toFixed(2));

// @ts-ignore
return price;
