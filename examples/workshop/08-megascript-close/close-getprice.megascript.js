/*
 * Close: write the price once, use it everywhere
 *
 * Scenario: "Sales quote banners by email, and the quote never matches the website."
 *
 * Setup:
 *   Megascript instance "WS GetPrice Quote", with this script and "Trigger via API" switched on.
 *   Product WS Rate Card Banner Plus (Demo 8, script 08-csv-lookup.js). Put its product id in PRODUCT_ID.
 *
 * Call (logged in to the storefront in the same browser):
 *   /megascript/trigger/WS%20GetPrice%20Quote/<accountId>?material=PVC%20440gsm&size=2000x800&quantity=10
 *
 * Expected: the same unit price as the product page, from the same pricing script.
 *   PVC 440gsm, 2000x800, qty 10: 23.04 x 1.10 = 25.344, + 15.00 / 10 = 1.50, = 26.84 per banner, 268.40 in total.
 */

var PRODUCT_ID = 0;
var DEFAULT_MATERIAL = 'PVC 440gsm';
var DEFAULT_SIZE = '2000x800';
var DEFAULT_QUANTITY = 10;

function reply(body, statusCode) {
    if (Run.Response) {
        Run.Response.ReturnData(JSON.stringify(body), 'application/json', statusCode);
    } else {
        Console.Log(JSON.stringify(body));
    }
}

function main() {
    var query = (Run.Request && Run.Request.Query) || {};
    var productId = parseInt(query.productId, 10) || PRODUCT_ID;
    var material = query.material || DEFAULT_MATERIAL;
    var size = query.size || DEFAULT_SIZE;
    var quantity = parseInt(query.quantity, 10) || DEFAULT_QUANTITY;

    // The same inputs a buyer picks on the product page.
    var request = new GetPriceRequestObject();
    request.Quantity = quantity;
    request.Attributes = { Material: material, Size: size };
    request.IncludeFormatted = true;
    request.IncludeCurrency = true;

    // Runs the product's own pricing script: no second copy of the price rules.
    var result = Run.Products.GetPrice(productId, request);

    if (!result.IsSuccess || !result.Data) {
        reply({ success: false, errors: result.Errors }, 400);
        return;
    }

    reply({
        success: true,
        productId: productId,
        material: material,
        size: size,
        quantity: quantity,
        unitPrice: result.Data.Price,
        unitPriceFormatted: result.Data.FormattedPrice,
        total: Math.round(result.Data.Price * quantity * 100) / 100,
        currency: result.Data.CurrencyCode
    }, 200);
}

main();
