// Lab supply model. Pure functions, synthetic numbers only.

export const KITS = [
  { id: 'drugs', name: 'Drug classes', assays: 8, perKit: 1200, price: 150 },
  { id: 'bup', name: 'Buprenorphine', assays: 1, perKit: 500, price: 250 },
  { id: 'oxy', name: 'Oxycodone', assays: 1, perKit: 800, price: 220 },
  { id: 'sv', name: 'Specimen validity', assays: 1, perKit: 5000, price: 800 },
];

export const FIXED = { workdays: 20, controls: 2, z: 1.65, standards: 3, washes: 2, slots: 100 };

export const DEFAULTS = {
  high: 300,
  standard: 540,
  sixMonth: 300,
  newPatients: 160,
  share: 0.6,
  rerun: 0.05,
  cv: 0.3,
  lead: 2,
  batch: 55,
  minutes: 12,
  faultRate: 0.02,
};

export function compute(p = {}) {
  const q = { ...DEFAULTS, ...p };
  const { workdays: W, controls, z } = FIXED;
  const overheadSlots = FIXED.standards + FIXED.washes;

  const prelims = (q.high * 2) / 3;
  const full = q.high / 3 + q.standard / 3 + q.sixMonth / 6 + q.newPatients;
  const total = prelims + full;
  const inHouse = total * q.share;
  const inHouseFull = full * q.share;
  const sendOut = total - inHouse;

  // Every assay runs on every in-house specimen, plus controls each run day.
  const testsPerAssay = inHouse * (1 + q.rerun) + W * controls;
  const d = testsPerAssay / W;
  const sigma = q.cv * d;
  const R = W;
  const L = q.lead;
  const S = d * (R + L) + z * sigma * Math.sqrt(R + L);
  const controlsShare = testsPerAssay > 0 ? (W * controls) / testsPerAssay : 0;

  const kits = KITS.map((k) => ({
    ...k,
    daysPerKit: k.perKit / d,
    monthsPerKit: k.perKit / testsPerAssay,
    orderUpTo: S,
    orderUpToKits: S / k.perKit,
    longLife: k.perKit / testsPerAssay > 6,
  }));

  const costPerSpecimen =
    inHouse > 0
      ? (KITS.reduce((a, k) => a + (k.assays * k.price) / k.perKit, 0) * testsPerAssay) / inHouse
      : 0;

  const lcmsPerDay = inHouseFull / W;
  const batchInterval = lcmsPerDay > 0 ? q.batch / lcmsPerDay : Infinity;
  const avgWait = batchInterval / 2;
  const runHours = ((q.batch + overheadSlots) * q.minutes) / 60;
  const pFault = 1 - Math.exp(-q.faultRate * runHours);
  const delayedPerBatch = (q.batch / 2) * pFault;
  const batchesPerMonth = inHouseFull / q.batch;
  const delayedPerMonth = batchesPerMonth * delayedPerBatch;
  const overheadShare = overheadSlots / (q.batch + overheadSlots);

  return {
    prelims, full, total, inHouse, inHouseFull, sendOut,
    testsPerAssay, d, sigma, S, controlsShare, kits, costPerSpecimen,
    lcmsPerDay, batchInterval, avgWait, runHours, pFault,
    delayedPerBatch, batchesPerMonth, delayedPerMonth, overheadShare,
  };
}

// Overhead share and delayed specimens a month across batch sizes.
export function batchSweep(p = {}, lo = 20, hi = 100) {
  const out = [];
  for (let b = lo; b <= hi; b++) {
    const r = compute({ ...p, batch: b });
    out.push({ batch: b, overheadShare: r.overheadShare, delayedPerMonth: r.delayedPerMonth });
  }
  return out;
}
