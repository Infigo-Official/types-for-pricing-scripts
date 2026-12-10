// @ts-check
// Scenario: "Delivery is priced by weight and destination, with a surcharge for the Highlands, Islands and Northern Ireland."
// Setup: Shipping.CustomScript plugin, active, delivery option line, for example "Standard delivery|STD".
//        Globals in this context: CheckoutItem only (no Item, no Session). Weights are in the store's
//        primary weight unit, which must be kg. Item.Weight is per copy, so multiply by Quantity.
//        This context cannot see script prices (FinalPrice is the catalogue price x quantity), so a rule
//        such as "free delivery over £150" cannot be based on the basket subtotal here.
// Expected: 3.4 kg to a mainland UK postcode -> £4.95 + 2 extra kg x £1.50 = £7.95.
//           Same parcel to KW15 (Orkney) -> £17.95. Same parcel to Ireland -> £12.50 + 4 kg x £3.00 = £24.50.

var UK_BASE = 4.95;
var UK_BASE_KG = 2;
var UK_PER_EXTRA_KG = 1.50;
var UK_REMOTE_SURCHARGE = 10.00;
var UK_REMOTE_AREAS = ['HS', 'ZE', 'KW', 'IV', 'BT'];
var INTERNATIONAL_BASE = 12.50;
var INTERNATIONAL_PER_KG = 3.00;

// CheckoutItem.Items is a .NET array: its size is Length (capital L). Items.length is undefined.
var items = CheckoutItem.Items;
// @ts-ignore: the type definitions declare Items as a JavaScript array.
var lineCount = items.Length;

var totalKg = 0;
for (var i = 0; i < lineCount; i++) {
    var line = items[i];
    totalKg += line.Weight * line.Quantity;
}
totalKg = Math.round(totalKg * 1000) / 1000;

var address = CheckoutItem.Address;
var country = address != null && address.Country != null ? String(address.Country.TwoLetterIsoCode) : '';
var postcode = address != null && address.ZipPostalCode != null ? String(address.ZipPostalCode).toUpperCase() : '';
var areaMatch = /^[A-Z]+/.exec(postcode);
var postcodeArea = areaMatch != null ? areaMatch[0] : '';

var price = null;

if (country == 'GB') {
    var extraKg = Math.max(Math.ceil(totalKg - UK_BASE_KG), 0);
    price = UK_BASE + extraKg * UK_PER_EXTRA_KG;

    if (HelperMethods.Contains(UK_REMOTE_AREAS, postcodeArea)) {
        price += UK_REMOTE_SURCHARGE;
        alert('Includes £' + UK_REMOTE_SURCHARGE.toFixed(2) + ' remote area surcharge');
    }
} else if (country != '') {
    price = INTERNATIONAL_BASE + Math.ceil(totalKg) * INTERNATIONAL_PER_KG;
}

if (price != null) {
    price = Math.round(price * 100) / 100;
}

debug('Option: ' + CheckoutItem.Mode + ', lines: ' + lineCount);
debug('Weight: ' + totalKg + ' kg, country: ' + country + ', postcode area: ' + postcodeArea);
debug('Delivery: ' + (price == null ? 'no address yet, option hidden' : price.toFixed(2)));

// @ts-ignore
return price;
