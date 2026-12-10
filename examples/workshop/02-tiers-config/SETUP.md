# G2 setup checklist

## 1. Scripts
In admin, create two pricing scripts and paste the files in as they are:

| Script name | File |
|---|---|
| WS Quantity Breaks | `02-quantity-breaks.js` (with `MODE = 'stepped'`) |
| WS Config Margins | `03-config-margins.js` |

Keep a second copy of `02-quantity-breaks.js` with `MODE = 'curve'` ready to paste.

## 2. Products
Create each product with one product variant. Product price can stay at 0; the script sets it.

| Product | Script | Attributes | Pricing script configuration |
|---|---|---|---|
| WS Business Cards | WS Quantity Breaks | none | leave empty |
| WS Postcards | WS Config Margins | Turnaround | paste `03-config-postcards.json` |
| WS Letterheads | WS Config Margins | Turnaround | paste `03-config-letterheads.json` |

Do not put these products in a product group. For a product in a group, the group's script and configuration are used instead, and the fields below are hidden.

## 3. Attaching the script and its configuration
1. **Catalog > Products**, edit the product.
2. Open the **Product variants** tab and click **Edit** on the variant.
3. On the **Info** tab, choose the script in **Attach a price script**.
4. Click **Save and Continue Edit**. The **Pricing script configuration** box only appears after the script is saved on the variant.
5. Paste the JSON into **Pricing script configuration**. Save again.
6. The **Test** button under the script runs it with the saved configuration, the default attribute values and the **Default basket quantity**.

The configuration must be valid JSON. Keep the numbers unquoted (`0.30`, not `"0.30"`), although the script accepts both.

## 4. Turnaround attribute
On WS Postcards and WS Letterheads, on the variant's **Attributes** tab:
- Attribute name exactly `Turnaround` (the script reads it by name).
- Values `Standard` (pre-selected) and `Rush`, both with no price adjustment.

## 5. Quantity settings
On the variant's **Info** tab:

| Setting | WS Business Cards | WS Postcards / WS Letterheads |
|---|---|---|
| Minimum basket quantity | 1 | 1 |
| Maximum basket quantity | 10000 | 10000 |
| Default basket quantity | 499 (so Test shows the cliff) | 500 |
| Packing quantity | 1 | 1 |
| Quantity selector mode | Units | Units |

- Leave any allowed-quantities list empty, so buyers can type any quantity.
- On the **Tier prices** tab, leave **Use Quantity Based Pricing** off and add no tier prices. The script holds the tiers.

## 6. Storefront setting to check
**Settings > Order settings > Round Price during calculation** must be **off**. The scripts return an unrounded price per item (499 cards: £0.110100…). If rounding is on, that becomes £0.11 and 499 cards show £54.89 instead of £54.94.

## 7. Dry run
- WS Business Cards: 499 → £79.84, 500 → £55.00. Curve: 499 → £54.94.
- WS Postcards, 500: Standard £71.50, Rush £85.80.
- WS Letterheads, 500: Standard £79.75, Rush £95.70.
- Put the Postcards margin back to 0.30 after rehearsal.
