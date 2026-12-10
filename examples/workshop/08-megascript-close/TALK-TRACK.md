# Close: Megascripts teaser (4 minutes)

## Part 1: one price, everywhere (2 minutes)
- **Pain:** "Sales quote banners by email from a spreadsheet, and the quote never matches the website."
- **What we change:** nothing in the pricing. A Megascript asks the storefront for the price with `Run.Products.GetPrice`, and the product's own pricing script (Demo 8) answers.
- **What to click:** WS Rate Card Banner Plus product page (PVC 440gsm, 2000x800, quantity 10) → new browser tab with the trigger URL below.
- **Expected:** both show **£26.84** per banner. 23.04 × 1.10 = 25.344, + setup 15.00 / 10 = 1.50, = 26.84. Total for 10: £268.40.
- **Benefit:** write the price once; reuse it in quotes, integrations and automations.
- **Fallback:** the JSON below.

### The call
Copy the **Trigger URL** from the instance page (Configuration > MegaScripts > MegaScripts Instances > `WS GetPrice Quote`) and add the inputs:
```
https://<storefront>/megascript/trigger/WS%20GetPrice%20Quote/<accountId>?material=PVC%20440gsm&size=2000x800&quantity=10
```
- Plain GET, so a browser tab is enough. `productId=<id>` can be added to price another product.
- **Who may call it:** the instance must have **Via API** ticked, otherwise the call returns 403. The call runs as the customer logged in to the storefront in that browser. If the instance has a **Customer role**, anyone without that role is sent to the login page. A guest is only passed to the script when **Allow guest context** is ticked.

### Expected response
```json
{
  "success": true,
  "productId": <id>,
  "material": "PVC 440gsm",
  "size": "2000x800",
  "quantity": 10,
  "unitPrice": 26.84,
  "unitPriceFormatted": "£26.84",
  "total": 268.4,
  "currency": "GBP"
}
```
A wrong value returns `success: false` with the platform's reason, for example `"Failed to find attribute value Vinyl for attribute Material"`.

*Say:* "No second copy of the price list. Change the CSV or the script, and the website, the quote tool and the ERP feed all move together."

## Part 2: what Megascripts do (2 minutes, one slide, no code)

> **Megascripts: your storefront, automated**
> - **Triggers:** a URL call, a schedule, or a platform event such as an order being placed.
> - **Order integrations:** send orders to your MIS or ERP, pull back status and tracking.
> - **PDF automation:** build, check and impose print files without anyone opening them.
> - **Cart guardrails:** check a basket before checkout and stop orders that can't be produced.
> - **Same platform data as your pricing scripts:** products, prices, customers, files, plus web services.
>
> *Next workshop: Megascripts, from first trigger to order integration.*

*Say:* "Pricing scripts decide the price. Megascripts do everything around it, and they can call out to the web, which pricing scripts never do. That is the next workshop."
