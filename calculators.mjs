// Original, dependency-free examples. Inputs are synthetic or supplied by the caller.
const MAX = BigInt(Number.MAX_SAFE_INTEGER);
function integer(value, name, min = 0, max = Number.MAX_SAFE_INTEGER) {
  if (!Number.isSafeInteger(value) || value < min || value > max) throw new RangeError(`${name} is outside its supported integer range`);
  return value;
}
function safeNumber(value) {
  if (value > MAX) throw new RangeError('Result exceeds the safe integer range');
  return Number(value);
}
const ceilDivide = (n, d) => (n + d - 1n) / d;

/** One currency, integer minor units. 3000 basis points = 30% shop commission. */
export function consignmentPayout({ netSalesCents, shopCommissionBps, paidCents }) {
  integer(netSalesCents, 'netSalesCents');
  integer(shopCommissionBps, 'shopCommissionBps', 0, 10000);
  integer(paidCents, 'paidCents');
  const share = (BigInt(netSalesCents) * (10000n - BigInt(shopCommissionBps)) + 5000n) / 10000n;
  if (BigInt(paidCents) > share) throw new RangeError('Paid amount exceeds the consignor share');
  return { consignorShareCents: safeNumber(share), remainingCents: safeNumber(share - BigInt(paidCents)) };
}

/** Whole portions only. 1000 basis points = 10% extra portions. */
export function cateringTrays({ guests, portionsEach, extraBps, trayCapacity }) {
  integer(guests, 'guests');
  integer(portionsEach, 'portionsEach', 1);
  integer(extraBps, 'extraBps', 0, 10000);
  integer(trayCapacity, 'trayCapacity', 1);
  const portions = ceilDivide(BigInt(guests) * BigInt(portionsEach) * (10000n + BigInt(extraBps)), 10000n);
  const trays = ceilDivide(portions, BigInt(trayCapacity));
  return { portions: safeNumber(portions), trays: safeNumber(trays), sparePortions: safeNumber(trays * BigInt(trayCapacity) - portions) };
}

/** Reservations are half-open [startMs, endMs); adjacent reservations are allowed. */
export function bookingOverlaps(records) {
  if (!Array.isArray(records) || records.length > 1000) throw new RangeError('Provide an array of at most 1000 bookings');
  const ids = new Map();
  for (const r of records) if (r && typeof r.id === 'string') ids.set(r.id, (ids.get(r.id) || 0) + 1);
  const normalized = records.map((r) => {
    if (!r || typeof r.id !== 'string' || !r.id.trim() || ids.get(r.id) !== 1 ||
        typeof r.resource !== 'string' || !r.resource.trim() ||
        !Number.isSafeInteger(r.startMs) || !Number.isSafeInteger(r.endMs) ||
        r.endMs <= r.startMs || !['Active', 'Cancelled'].includes(r.status)) return null;
    return { ...r, resource: r.resource.trim() };
  });
  return records.map((r, i) => {
    const current = normalized[i];
    if (!current) return { row: i + 1, id: r?.id ?? null, status: 'Check input', conflictsWith: [] };
    if (current.status === 'Cancelled') return { row: i + 1, id: current.id, status: 'Cancelled', conflictsWith: [] };
    const conflictsWith = normalized.flatMap((other, j) => other && i !== j && other.status === 'Active' &&
      other.resource === current.resource && other.startMs < current.endMs && other.endMs > current.startMs ? [other.id] : []);
    return { row: i + 1, id: current.id, status: conflictsWith.length ? 'Review overlap' : 'No active overlap', conflictsWith };
  });
}
