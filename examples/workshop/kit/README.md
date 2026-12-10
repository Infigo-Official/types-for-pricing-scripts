# Pricing scripts workshop kit

Write Infigo pricing scripts in VS Code with autocomplete, hover help and error checking, then paste the same file into admin. There is no build step.

## Get started in 3 steps

1. **Install.** You need [Node.js](https://nodejs.org) (LTS). In this folder, run:
   ```
   npm install
   ```
   This installs [`@infigo-official/types-for-pricing-script`](https://www.npmjs.com/package/@infigo-official/types-for-pricing-script) and TypeScript.

2. **Open in VS Code.** Open this folder in VS Code and create your script in a `scripts` folder inside it, for example `scripts\my-price.js`. Make `// @ts-check` the first line. Type `Item.` and VS Code lists everything a pricing script can read. Hover a name to see its documentation.

3. **Write, check, paste.** Write the script. Check every script at once with:
   ```
   npm run check
   ```
   No output means no errors. Then copy the whole file into **Admin > Catalogue > Pricing Scripts**, attach the script to a product, save, and press **Test** on the product.

## The `// @ts-ignore` line

A pricing script ends with a top-level `return`. The engine needs it, but TypeScript reports it as an error (TS1108). Put `// @ts-ignore` on the line directly above it:

```js
// @ts-ignore
return price;
```

## The pricing engine runs ES5

- Use `var` and `function`. No `let`, `const`, arrow functions, template literals or classes.
- No `Array.prototype.find`, `includes` or `Object.assign`. The kit flags these for you.
- Platform values are wrapped objects. Compare with `==`, not `===`, or convert first with `String(x)` / `Number(x)`.
- For role names use `HelperMethods.Contains(Item.CustomerRoles, 'Trade')`, not `indexOf`.
- Check for `null` before calling a method on a platform value: calling a method on null fails with `Function expected`.

## Good to know

- The script returns the price of **one unit**. The platform multiplies it by the quantity for the basket line.
- `debug(...)` messages show in the admin Test results. Customers do not see them.

## Links

- Documentation: https://infigo-official.github.io/types-for-pricing-scripts/
- npm package: https://www.npmjs.com/package/@infigo-official/types-for-pricing-script
