# Small business calculation examples

Working in Excel? Try the [physical inventory count and reorder point example](inventory-stocktake-and-reorder-point.md). Paste the formulas into a blank sheet to see when to order 15 units and when to recount first.

Free, dependency-free JavaScript examples for three recurring administrative calculations: booking overlaps, catering trays and consignment payouts. All examples use fictional records. No account, network request, tracking script or payment is required to run this code.

## Run locally

Download this repository, install Node.js 20 or newer if needed, and run:

```sh
node demo.mjs
node --test calculators.test.mjs
```

## 1. Consignment payout after a partial payment

```js
consignmentPayout({
  netSalesCents: 10000,
  shopCommissionBps: 3000,
  paidCents: 2000
});
// { consignorShareCents: 7000, remainingCents: 5000 }
```

The shop commission is 30%, so the consignor share of a $100 net sale is $70. After a $20 partial payout, $50 remains. Money is entered in integer minor units of one chosen currency. Commission is entered in basis points: 100 basis points = 1%. Half-minor-unit shares round up. Returns, fees and taxes must already be reflected in your agreed net sale amount; this code does not determine those rules or transfer funds.

## 2. Whole trays from a portion plan

```js
cateringTrays({
  guests: 60,
  portionsEach: 1,
  extraBps: 1000,
  trayCapacity: 12
});
// { portions: 66, trays: 6, sparePortions: 6 }
```

An extra allowance of 10% adds six portions to 60, giving 66. Whole trays of 12 require six trays, leaving six spare portions. This example supports whole portions per guest. You choose serving sizes and allowances; the code does not make food-handling or shelf-life decisions.

## 3. Half-open booking intervals

Two active rows conflict when they have the same resource and:

```js
other.startMs < current.endMs && other.endMs > current.startMs
```

The strict inequalities allow one booking to end exactly when another starts. Cancelled rows do not block a resource. Invalid intervals, missing identifiers and duplicate identifiers receive `Check input`. Dates must be supplied as integer Unix milliseconds, converted consistently to the same time basis. Resource names are trimmed and case-sensitive. Up to 1,000 rows are supported; this simple pairwise implementation is intended for small lists, not a concurrent booking service.

| Case | Result |
| --- | --- |
| Bay 1, 09:00–10:00 and 09:30–10:30 | Both need review |
| Bay 1, 09:00–10:00 and 10:00–11:00 | No overlap |
| Same times, different bays | No overlap |
| Overlapping row changed to Cancelled | Conflict clears |
| End before start or duplicate ID | Check input |

## Verification and limitations

The included 12 Node.js tests cover partial payouts, rounding, overpayment, zero guests, whole-tray allocation, invalid inputs, symmetric overlap, adjacent slots, cancellation and duplicate IDs. This code does not reserve resources, message customers or process payments. Staff must review its results against their actual records. No personal data or credentials are included. Original code and documentation were prepared with AI assistance and checked before publication.

## Related spreadsheet versions — optional, paid

Disclosure: the publisher also offers these Excel workbooks. The code above remains free; buying a workbook is not required to use it. If you prefer a formatted spreadsheet with a blank tracker, worked examples and input controls, inspect the actual download previews and compatibility on the relevant page:

- [Consignment sales and partial-payout tracker](https://marginfieldstudio.gumroad.com/l/mworu?utm_source=github&utm_medium=readme&utm_campaign=calculation_examples)
- [Catering portion and tray planner](https://marginfieldstudio.gumroad.com/l/rgdfuw?utm_source=github&utm_medium=readme&utm_campaign=calculation_examples)
- [Detailing bay overlap tracker](https://marginfieldstudio.gumroad.com/l/xnzpli?utm_source=github&utm_medium=readme&utm_campaign=calculation_examples)

The spreadsheet workflows differ from these small code examples; Microsoft Excel is required for those downloads. No sales, savings or operational outcome is guaranteed.
