# G1 Talk track: typed scripts in VS Code

## Opening line (one minute)

> "Every pricing script you write is a price list that runs on its own. When a script has a typo, it does not crash. It quietly charges the wrong price until a customer or an accountant notices. Today we write scripts in VS Code with Infigo's free type package. The editor knows every value a script can read, explains each one as you hover, and underlines a mistake in red before it reaches your storefront. That means fewer broken prices in production. It also means a new developer can be productive on day one, because the editor teaches them the platform as they type."

## Demo 1: Price from cost, rounded the way a shop prices
- **Pain:** "Our prices come out as £23.422. They look machine-made and nobody trusts them."
- **What we change:** a 40% margin on the cost, rounded up to the next .49 or .99, with a £10 minimum per line.
- **What to click:** VS Code (`01-first-markup.js`) → paste into Admin > Catalogue > Pricing Scripts → WS Markup Demo product → **Test**.
- **Expected:** quantity 1. Before (no script): £16.73. After: 16.73 × 1.40 = 23.422, rounded up to **£23.49**. Line £23.49, which is above the £10 minimum.
- **Benefit:** shop-style prices from your real costs, with a safety net, in a short script anyone can read.
- **Fallback:** show the Test results below.

### Live moments (in order)

1. **Autocomplete.** On a blank line, type `Item.` and pause. VS Code lists every member: `Price`, `Quantity`, `ProductName`, `CustomerRoles` and more.
   *Say:* "No more guessing names or searching old scripts."

2. **Hover docs.** Hover `Price` in `Item.Price`. The tooltip reads "The standard product variant price in the base currency."
   *Say:* "The documentation comes to you."

3. **The typo.** On the `var quantity` line, change `Item.Quantity` to `Item.Quantitiy`. A red squiggle appears. Hover it:
   ```
   Property 'Quantitiy' does not exist on type 'Item'. Did you mean 'Quantity'?
   ```
   From the terminal, `npm run check` in `kit` reports the same error:
   ```
   ../01-authoring/01-first-markup.js(33,40): error TS2551: Property 'Quantitiy' does not exist on type 'Item'. Did you mean 'Quantity'?
   ```
   *Say:* "Without the types this script still runs. Quantity becomes 'not a number' and the £10 minimum silently stops working. A £5 product would sell for £7.49 instead of £10. Here, we catch it before saving." Undo the typo.

4. **Docs site.** Open https://infigo-official.github.io/types-for-pricing-scripts/, press `/` (or click the search icon) and type `Quantity`. Several results appear; choose `Quantity` under `OrderItem.Item` (others belong to tiers, versions and similar names). It opens
   https://infigo-official.github.io/types-for-pricing-scripts/interfaces/OrderItem.Item-1.html#Quantity
   *Say:* "Same documentation, searchable, for the whole team."

5. **Paste and Test.** Copy the whole file. In admin, paste it into the **WS Markup Demo** script and save. Open the WS Markup Demo product and press **Test**. Expected:
   ```
   Custom script executed with result: 23.49
   Execution time: <n>ms
   Script output
   --: [Debug] [All] Cost £16.73 + 40% margin = £23.42
   --: [Debug] [All] Rounded up to price point: £23.49
   --: [Debug] [All] Quantity 1, line £23.49 (minimum £10.00)
   --: [Debug] [All] Unit price returned: £23.49
   ```
   *Say:* "The same file we checked in VS Code. Nothing to compile, nothing to convert."

### If someone asks

- **Unit price or line total?** The script returns the price of one unit. The platform multiplies it by the quantity for the basket line. That is why the minimum compares unit price × quantity with £10.
- **Why `// @ts-ignore` above `return`?** The engine needs a top-level `return`. TypeScript does not allow one, so we silence that one check.
- **Where does the minimum kick in?** With a £5 cost: 5 × 1.40 = 7.00, rounded to £7.49, below £10, so the line is charged **£10.00**.
