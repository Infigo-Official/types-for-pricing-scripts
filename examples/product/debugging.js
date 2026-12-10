// @ts-check
/*
 * Debugging: inspect inputs, guard nulls, compare platform values
 *
 * Scenario: "A customer says the price is wrong, and nobody can see what the script did."
 *
 * Setup: any product with Specifications. Assign this script and press Test in admin.
 *
 * Expected: the Test panel lists the inputs and the checks below, then the result 10.
 */

var PRICE = 10.00;

// 1. Look at the inputs: ToJson turns any value into readable text.
debug(Item.ToJson(Item.Specifications));
debug(Item.ToJson({ product: Item.ProductName, quantity: Item.Quantity, context: Item.ScriptContext }));

// 2. A Specification the product may not have: null when it is missing.
function specValue(key) {
    for (var i = 0; i < Item.Specifications.length; i++) {
        if (Item.Specifications[i].Key == key) { return Item.Specifications[i].Value; }
    }
    return null;
}
var finish = specValue('Finish');

// Without the null check, a product with no Finish specification stops the script with "Function expected":
// var isGloss = finish.indexOf('Gloss') >= 0;
// The fix: check for null first.
var isGloss = finish != null && finish.indexOf('Gloss') >= 0;
debug('Gloss finish: ' + isGloss);

// 3. Platform text arrives as an object: === compares the object, == compares the text.
debug("ScriptContext === 'Product': " + (Item.ScriptContext === 'Product'));
debug("ScriptContext == 'Product': " + (Item.ScriptContext == 'Product'));
debug("String(ScriptContext) === 'Product': " + (String(Item.ScriptContext) === 'Product'));

// @ts-ignore
return PRICE;
