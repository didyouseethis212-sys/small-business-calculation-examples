# How to calculate a reorder point in Excel after a physical inventory count

A shelf count tells you what is physically present. A reorder decision also needs to account for units already promised to customers. Here is a copyable Excel example for a small shop that sells whole units. One item needs an order for 15 units. The other needs a recount before anyone places an order.

## Try it with two items

Copy the tab-separated block into cell A1 of a blank Excel sheet. It uses English Excel function names and commas. If everything lands in column A, choose **Data → Text to Columns → Delimited → Tab**. Replace the example values in rows 2 through 9 with your own records.

```text
Field	Travel tins	Coaster sets
Recorded stock	34	40
Physical count	32	37
Approved adjustment	-2	-1
Reserved for customers	8	4
Average units used per day	3.5	2
Supplier lead days	5	3
Safety days	2	2
Extra cover days	4	7
Unresolved count difference	=IF(COUNT(B2:B4)=3,B3-B2-B4,"")	=IF(COUNT(C2:C4)=3,C3-C2-C4,"")
Decision check	=IF(COUNT(B2:B9)<>8,"Complete inputs",IF(OR(MIN(B2:B3,B5:B9)<0,B5>B3,B2<>ROUND(B2,0),B3<>ROUND(B3,0),B4<>ROUND(B4,0),B5<>ROUND(B5,0)),"Check inputs",IF(B10<>0,"Resolve count",IF(B6=0,"Review usage","Ready"))))	=IF(COUNT(C2:C9)<>8,"Complete inputs",IF(OR(MIN(C2:C3,C5:C9)<0,C5>C3,C2<>ROUND(C2,0),C3<>ROUND(C3,0),C4<>ROUND(C4,0),C5<>ROUND(C5,0)),"Check inputs",IF(C10<>0,"Resolve count",IF(C6=0,"Review usage","Ready"))))
Available units	=IF(B11="Ready",B3-B5,"")	=IF(C11="Ready",C3-C5,"")
Reorder point	=IF(B11="Ready",B6*(B7+B8),"")	=IF(C11="Ready",C6*(C7+C8),"")
Target stock	=IF(B11="Ready",B6*(B7+B8+B9),"")	=IF(C11="Ready",C6*(C7+C8+C9),"")
Suggested whole units to order	=IF(B11="Ready",IF(B12<=B13,ROUNDUP(MAX(0,B14-B12),0),0),"")	=IF(C11="Ready",IF(C12<=C13,ROUNDUP(MAX(0,C14-C12),0),0),"")
```

## Read the two decisions

**Travel tins.** The stock record says 34. A count confirms 32, and a documented write-off accounts for the two missing units. Eight of the 32 are reserved, leaving 24 available. At 3.5 units per day, five days of supplier lead time plus two safety days gives a reorder point of 24.5. Available stock is below that point. Adding four more days of cover gives a target of 38.5 units. The shortfall is 14.5, so the suggested order rounds up to **15 tins**.

**Coaster sets.** The record says 40 and the shelf holds 37. Only one unit of the three-unit difference has an approved adjustment. The unresolved difference is **−2**. Excel shows **Resolve count** and leaves the order quantity blank. Recount the shelf and check the transaction record. If the full three-unit write-off is later documented and approved, change C4 to `-3`. Thirty-three units are then available after reservations, above the reorder point of 10. The suggested order is **0 sets**.

## Use the rule on your stock

Enter each count and its reservations for the same SKU, location, unit of measure and point in time. Enter zero for an approved adjustment when no adjustment has been authorized. Negative adjustments reduce recorded stock and positive adjustments increase it.

The sheet triggers an order review when available units are at or below the reorder point. Extra cover days affect the quantity ordered once that threshold is reached. The example assumes there is no incoming purchase order. Check open orders, supplier pack sizes and minimum quantities before ordering. If usage is zero or reservations exceed the physical count, the sheet flags the row for review.

For repeated stocktakes, our paid bundle includes separate count-reconciliation and reorder-planning workbooks with worked examples. [Inventory Management Spreadsheet Bundle for Excel](https://marginfieldstudio.gumroad.com/l/wyqfzn)
