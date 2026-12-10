# Script engine compatibility

Pricing scripts run on an embedded JavaScript engine that supports **ES5** (ECMAScript 5.1, the 2009 edition of JavaScript). Newer syntax and library functions are not available, and some platform values behave differently from plain JavaScript values.

This applies to every script type that uses these definitions: product pricing scripts, checkout attribute scripts, shipping scripts and discount requirement scripts.

## Contents

- [ES5 only](#es5-only)
- [The script ends with a top-level return](#the-script-ends-with-a-top-level-return)
- [Platform values are wrapped objects](#platform-values-are-wrapped-objects)
- [.NET arrays use Length](#net-arrays-use-length)
- [Calling a method on null](#calling-a-method-on-null)
- [Members to avoid](#members-to-avoid)
- [What a script cannot do](#what-a-script-cannot-do)
- [Let the editor catch it](#let-the-editor-catch-it)

## ES5 only

A script that uses anything in the left column fails when it runs, usually with a syntax error before any line executes.

| Not supported (ES2015 and later) | Use instead (ES5) |
|---|---|
| `let`, `const` | `var` |
| Arrow functions `(x) => x * 2` | `function (x) { return x * 2; }` |
| Template literals `` `Total: ${total}` `` | `'Total: ' + total` |
| Default parameters `function f(x = 1)` | `if (x === undefined) { x = 1; }` |
| Destructuring `var { a, b } = obj` | `var a = obj.a; var b = obj.b;` |
| Spread `[...list]`, `f(...args)` | `list.slice()`, `f.apply(null, args)` |
| `for (var x of list)` | `for (var i = 0; i < list.length; i++)` |
| `class` | constructor functions, or plain objects and functions |
| `array.includes(x)` | `array.indexOf(x) >= 0` (plain JavaScript values only, see below) |
| `array.find(fn)`, `array.findIndex(fn)` | a `for` loop, or `array.filter(fn)[0]` |
| `Array.from(x)` | a `for` loop |
| `text.startsWith(s)`, `text.endsWith(s)` | `text.indexOf(s) === 0`, `text.slice(-s.length) === s` |
| `text.includes(s)` | `text.indexOf(s) >= 0` |
| `text.padStart(n, '0')` | a loop, or `('0000' + text).slice(-n)` |
| `Object.assign(a, b)` | copy the properties in a `for (var k in b)` loop |
| `Object.values(o)`, `Object.entries(o)` | `Object.keys(o)` and index into `o` |
| `Number.isNaN(x)`, `Number.isInteger(x)` | `isNaN(x)`, `x % 1 === 0` |
| `Map`, `Set`, `Symbol`, `Promise`, `async`/`await` | plain objects and arrays; scripts are synchronous |

These ES5 features are available: `Array.prototype.forEach`, `map`, `filter`, `reduce`, `some`, `every`, `indexOf`, `String.prototype.trim`, `Object.keys`, `JSON.parse` and `JSON.stringify`, `Math`, `Date` and regular expressions.

## The script ends with a top-level return

The engine takes the script's result from a `return` statement at the top level of the script, outside any function:

```js
var price = Item.Price * 1.4;

// @ts-ignore
return price;
```

TypeScript reports a top-level `return` as an error (TS1108). The `// @ts-ignore` line directly above it silences that error in the editor and does nothing at runtime.

A product pricing script returns the price of **one unit**. The platform multiplies it by the quantity for the basket line.

## Platform values are wrapped objects

Strings, numbers and booleans that come from the platform arrive as wrapped objects, not as plain JavaScript values. This covers `Item.ScriptContext`, `Item.Price`, `Item.IsTierPriceMode`, attribute values, specification values, CSV cells and role names. Values you create in the script yourself are plain values.

Strict equality compares object identity, so it never matches a wrapped value:

| This does not work | This works |
|---|---|
| `Item.ScriptContext === 'Product'` | `Item.ScriptContext == 'Product'`, or `String(Item.ScriptContext) === 'Product'` |
| `Item.IsTierPriceMode === false` | `if (Item.IsTierPriceMode)` or `if (!Item.IsTierPriceMode)` |
| `Item.CustomerRoles.indexOf('Trade') >= 0` | `HelperMethods.Contains(Item.CustomerRoles, 'Trade')` |
| `rows[0].indexOf('Price')` on a CSV row | a loop comparing each `rows[0][c] == 'Price'` |
| `switch (Item.getAttributeValue('Paper'))` (uses `===`) | `switch (String(Item.getAttributeValue('Paper')))` |
| `lookup[Item.getAttributeValue('Paper')]` | usually works, but `lookup[String(...)]` is clearer |

String methods such as `indexOf`, `toLowerCase` and `split` work on wrapped strings. Arithmetic works on wrapped numbers. When in doubt, convert once at the top of the script and use the plain value from then on:

```js
var context = String(Item.ScriptContext);
var paper = String(Item.getAttributeValue('Paper') || '');
var width = Number(Item.getAttributeValue('Width'));
```

## .NET arrays use Length

Most lists the platform hands to a script are JavaScript arrays (`Item.CustomerRoles`, `Session.CartItems`, CSV rows). `CheckoutItem.Items`, used by shipping scripts, is a .NET array instead:

| This does not work | This works |
|---|---|
| `CheckoutItem.Items.length` (it is `undefined`, so a loop on it never runs) | `CheckoutItem.Items.Length` |
| `CheckoutItem.Items.forEach(...)`, `.map(...)`, `.filter(...)` | an index loop: `for (var i = 0; i < items.Length; i++) { var line = items[i]; }` |

The failure is silent: a weight or total built in such a loop stays 0 and the script still returns a price. These definitions declare `Items` as an array, so the editor reports `Length` as unknown: put `// @ts-ignore` on the line above it, as [`examples/checkout/shipping-weight-destination.js`](examples/checkout/shipping-weight-destination.js) does.

## Calling a method on null

Calling a method on a value that is `null` fails with **`Function expected`**, not with the usual `Cannot read property` message. Some platform values are null in real data, for example `Item.Sku` on a product with no SKU, or an attribute the buyer has not filled in.

```js
// Fails with "Function expected" when the product has no SKU
var isPromo = Item.Sku.indexOf('PROMO') === 0;

// Works
var isPromo = Item.Sku != null && Item.Sku.indexOf('PROMO') === 0;
```

When a script fails with `Function expected`, look for a method call on a value that can be null on the line reported.

## Members to avoid

| Member | Why | Instead |
|---|---|---|
| `Item.SpecialPrice` | throws when the product has no special price set, so `Item.SpecialPrice \|\| Item.Price` does not work as a fallback | do not read it; use `Item.Price` and keep promotional prices in your own constants or ScriptConfig |

## What a script cannot do

- **No network access.** There is no `fetch`, `XMLHttpRequest` or HTTP client. Data comes from the item, the session, the configuration and files.
- **Files** come only from Global Additional Data (for example a CSV rate card, read with `Item.getRowsFromLookup`) and from files the buyer uploads (`Item.getFileInfo`).
- **No modules.** There is no `require` or `import`. Each script is one self-contained file.
- **No timers.** There is no `setTimeout` or `setInterval`; a script runs from top to bottom and returns.

## Let the editor catch it

Install this package and type-check your scripts with `"target": "ES5"` and `"lib": ["ES5"]`. The editor then underlines most of the left column of the ES5 table, such as `includes` or `Object.assign`, before the script reaches the platform. See the [Quick Start](README.md#quick-start), or copy the ready-made VS Code kit in [`examples/kit`](examples/kit).

The type checker cannot see the wrapped-value rules: `Item.ScriptContext === 'Product'` type-checks cleanly and still never matches. Follow the table above for those.
