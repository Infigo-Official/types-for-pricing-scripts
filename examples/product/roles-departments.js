// @ts-check
/*
 * Trade, retail and a corporate contract price on one product
 *
 * Scenario: "Trade resellers, the public and our corporate client all buy the
 *            same business cards, but each should pay their own price."
 *
 * Setup:
 *   - A business card product, no attributes.
 *   - Customer role with system name "Trade".
 *   - Department "Marketing" with cost code "MKT".
 *
 * Expected for 500 cards:
 *   - retail customer           retail                 £55.00 (£0.11 each)
 *   - customer with Trade role  retail x 0.80          £44.00 (£0.088 each)
 *   - customer in MKT dept.     contract 500 x £0.09   £45.00 (£0.09 each)
 */

var TRADE_ROLE = 'Trade';
var TRADE_FACTOR = 0.80;
var CONTRACT_COST_CODE = 'MKT';
var CONTRACT_UNIT_PRICE = 0.09;

// Business-card tiers (as in quantity-breaks.js): pack total / quantity = price per card.
var RETAIL_TIERS = [
    { Quantity: 100, Price: 25 / 100, CustomerRole: '' },
    { Quantity: 250, Price: 40 / 250, CustomerRole: '' },
    { Quantity: 500, Price: 55 / 500, CustomerRole: '' },
    { Quantity: 1000, Price: 80 / 1000, CustomerRole: '' }
];

function retailUnitPrice(quantity) {
    return HelperMethods.InterpolatePrice(quantity, RETAIL_TIERS);
}

var quantity = Item.Quantity;
var retail = retailUnitPrice(quantity);

// The admin Test has no customer department, so the cost code can be null or empty.
var costCode = Item.DepartmentCostCode != null ? String(Item.DepartmentCostCode) : '';
var isTrade = HelperMethods.Contains(Item.CustomerRoles, TRADE_ROLE);

var price = retail;
var rule = 'retail: no contract and no trade role';

// A negotiated contract is a promise to one client, so it wins over any general discount.
if (costCode == CONTRACT_COST_CODE) {
    price = CONTRACT_UNIT_PRICE;
    rule = 'contract: department cost code is ' + CONTRACT_COST_CODE;
} else if (isTrade) {
    price = retail * TRADE_FACTOR;
    rule = 'trade: customer has role ' + TRADE_ROLE;
}

debug('Quantity: ' + quantity);
debug('Department cost code: "' + costCode + '", trade role: ' + isTrade);
debug('Retail per card: ' + retail.toFixed(4));
debug('Rule applied: ' + rule);
debug('Per card: ' + price.toFixed(4) + ', line total: ' + (price * quantity).toFixed(2));

// @ts-ignore
return price;
