import { consignmentPayout, cateringTrays, bookingOverlaps } from './calculators.mjs';
console.log('Consignment:', consignmentPayout({netSalesCents:10000, shopCommissionBps:3000, paidCents:2000}));
console.log('Catering:', cateringTrays({guests:60, portionsEach:1, extraBps:1000, trayCapacity:12}));
const start = Date.UTC(2026,10,14,9);
console.log('Bookings:', bookingOverlaps([
  {id:'A',resource:'Bay 1',startMs:start,endMs:start+3600000,status:'Active'},
  {id:'B',resource:'Bay 1',startMs:start+1800000,endMs:start+5400000,status:'Active'},
  {id:'C',resource:'Bay 2',startMs:start,endMs:start+3600000,status:'Active'}
]));
