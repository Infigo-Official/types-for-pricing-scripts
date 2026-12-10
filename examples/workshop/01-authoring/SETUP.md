# G1 Setup: typed scripts in VS Code

## Storefront (admin UI only)

1. **Product.** Catalogue > Products > Add new:
   - Name: `WS Markup Demo`
   - Price: `16.73`
   - No attributes, no tier prices, no special price
   - Order minimum quantity 1, default quantity 1 (the Test button prices the default quantity)
   - Published, visible on the storefront
2. **Pricing script.** Catalogue > Pricing Scripts > Add new:
   - Name: `WS Markup Demo`
   - Script: paste `01-authoring\01-first-markup.js` as it is, comment lines included
   - Save
3. **Attach the script.** Open WS Markup Demo, then the product variant. In **Attach a price script** choose `WS Markup Demo` and save. The **Run Script: WS Markup Demo** block with the **Test** button appears only after saving.
4. **Check.** Press **Test**. The result must read `Custom script executed with result: 23.49`, followed by four `[Debug]` lines (see TALK-TRACK.md).
5. **Optional, storefront debug lines.** Configuration > Settings > Catalogue Settings > tick **Show debug messages for custom scripts**. Only admins see them.
6. **Before the session.** Detach the script (set **Attach a price script** back to none) so the product page shows the "before" price of £16.73. Keep the final script in a VS Code tab for pasting.

## Presenter machine

1. **Node.js** LTS (20 or later). Check with `node -v`.
2. **VS Code** (any recent version). The built-in JavaScript and TypeScript support is enough; no extensions needed.
3. **Install the kit:**
   ```
   cd ScriptLibrary\PricingScripts\Workshop\kit
   npm install
   npm run check
   ```
   `npm run check` must finish without errors.
4. **Open the folder.** In VS Code, open `ScriptLibrary\PricingScripts\Workshop\01-authoring`. Its `jsconfig.json` points VS Code at the kit's types, so autocomplete and red squiggles work in this folder. Open `01-first-markup.js` and confirm that hovering `Item.Price` shows a tooltip.
5. **Browser tabs, ready before the session:**
   - https://infigo-official.github.io/types-for-pricing-scripts/
   - Admin: the WS Markup Demo pricing script and the WS Markup Demo product variant
   - Storefront: the WS Markup Demo product page
6. **Font size.** Zoom VS Code to about 150% (Ctrl + =) and turn on word wrap (Alt + Z) so the back row can read the code.
