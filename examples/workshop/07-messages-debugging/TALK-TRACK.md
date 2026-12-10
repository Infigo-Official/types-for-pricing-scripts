# G7 Talk track: messages and debugging

## Opening line (30 seconds)

> "A price that jumps without a reason loses the sale. Buyers abandon carts when a price jumps without explanation. And when a customer phones to complain, support can't see why a price was what it was. Two fixes, both one line each: tell the buyer why, and leave staff a note that buyers never see."

## Demo 12: Tell the buyer why
- **Pain:** "A small banner costs £25 and nothing says why, so the buyer leaves the basket."
- **What we change:** three message lines in the banner script: `alert` in the basket, `warning` on the product page, `debug` for staff only.
- **What to click:** WS Banner product page → basket → admin product **Test**.
- **Expected** (Every 50cm eyelets):
  - 500 × 300 mm: 0.15 m² × £18 = 2.70, + 1.6 m × £1.50 = 2.40, = 5.10, so **£25.00**. Basket shows "Minimum charge of £25 applied".
  - 3500 × 800 mm: 2.8 × 18 = 50.40, + 8.6 × 1.50 = 12.90, = **£63.30**. Product page shows "Banners over 3 m are made in two parts".
  - 2000 × 800 mm: **£37.20**, no message.
- **Benefit:** buyers see why the price is what it is; staff see how it was worked out.
- **Fallback:** the Test panel output below.

### Where each message shows

| Location argument | Product page | After the editor | Basket | Admin Test |
|---|---|---|---|---|
| none, or `Constants.MessageArea.All` | yes | yes | yes | yes |
| `Constants.MessageArea.ProductDetails` | yes | no | no | yes |
| `Constants.MessageArea.PostEditor` | no | yes | no | yes |
| `Constants.MessageArea.ProductDetailsAndPostEditor` | after an option change only | yes | no | yes |
| `Constants.MessageArea.Basket` | no | no | yes | yes |
| `Constants.MessageArea.AdminArea` | no | no | no | yes |

- `debug` lines are only recorded for the Test panel, or for a logged-in admin when Catalog settings > "Show debug messages for custom scripts" is on. Buyers never get them.
- Buyers see the text only. `alert`, `warning` and `error` differ only by CSS class (`priceScriptType_Info`, `_Warning`, `_Error`), so a theme can colour them.

### Test panel (WS Banner, Eyelets pre-selected "Every 50cm")
The Test panel sends no text box values, so the script prices its sample size.
```
Custom script executed with result: 37.2
Execution time: <n>ms
Script output
--: [Debug] [AdminTest] No size entered, pricing the sample size
--: [Debug] [AdminTest] Size 2000 x 800 mm, eyelets: Every 50cm
--: [Debug] [AdminTest] Area 1.60 m², perimeter 5.60 m, rule: area + eyelets
--: [Debug] [AdminTest] Price per banner: 37.20
```
Each output line is `--: [<Type>] [<Location>] <message>`. Types: `Info` (alert), `Warning`, `Error`, `Debug`, `Console`. Locations: `All`, `ProductDetails`, `PostEditor`, `ProductDetailsAndPostEditor`, `Basket`, `AdminTest`.

*Say:* "The basket and product page messages do not show in this Test run because the sample size triggers neither rule. On the storefront, each one shows only where we sent it."

## Demo 13: When it goes wrong
- **Pain:** "A customer says the price is wrong, and nobody can see what the script did."
- **What we change:** un-comment the planted bug on line 28, Save, Test. Then put the comment back.
- **What to click:** admin → WS Flyers product (pricing script `WS 13 Debugging`) → **Test**, three times: working, broken, fixed.
- **Expected:** working and fixed: result **10** with the inputs listed. Broken: the error below, and no price.
- **Benefit:** you can see what the script read, and the exact line where it stopped.
- **Fallback:** the outputs below.

### Test panel, working
```
Custom script executed with result: 10
Execution time: <n>ms
Script output
--: [Debug] [All] [
  {
    "Key": "BaseCostPer100",
    "Value": "12",
    "DefaultValue": "12"
  }
]
--: [Debug] [All] {
  "product": "WS Flyers",
  "quantity": <the product's default quantity>,
  "context": "Product"
}
--: [Debug] [All] Gloss finish: false
--: [Debug] [All] ScriptContext === 'Product': false
--: [Debug] [All] ScriptContext == 'Product': true
--: [Debug] [All] String(ScriptContext) === 'Product': true
```
The page may show the JSON on one line. The content is the same.

*Say about the last three lines:* "Text from the platform is an object, not plain text. `===` asks 'same object?' and says no. Use `==`, or wrap it in `String(...)`."

### Test panel, planted bug (line 28 un-commented)
WS Flyers has no `Finish` specification, so `finish` is null.
```
Error executing custom price script WS 13 Debugging - <script id>: Function expected.
Line: 308 Char: 0
var isGloss = finish.indexOf('Gloss') >= 0 -> '[no result]' -- <the debug lines that ran before the error>
```
- **"Function expected."** means a method was called on something that is null or missing.
- **Line 308 is line 28 of our file.** The platform adds 280 lines of its own helpers in front of every script. Subtract 280 (true for a product with no ScriptConfig JSON).
- `Char` is the column where the statement starts. The code after it is the statement that failed.
- On the storefront the buyer does not see an error. The script is skipped, the product's normal price is charged, and the error goes to the system log as "Error executing price script. Normal pricing will take place." That is why you test here first.

*Say:* "The fix is one null check: `finish != null && ...`. Put the comment back, Test again, and we are back to 10."

## Limits slide

> **What a pricing script can and cannot do**
> - **No network access.** A script cannot call a web service or a URL. Use Megascripts for that (next workshop).
> - **ES5 JavaScript only.** `var` and `function`; no `let`, `const`, arrow functions, template strings or classes.
> - **Files only from GlobalData and the buyer's uploads.** Rate cards go in GlobalData; artwork comes from the upload attribute.
> - **Execution time.** There is no time limit, but the script runs every time a price is shown: product page, each option change, every basket line, checkout. Keep it to a few milliseconds. The Test panel shows the time for every run.
