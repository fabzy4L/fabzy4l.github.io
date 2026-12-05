import { compute, DEFAULTS } from './model.js';

let fail = 0;
function near(name, got, want, relTol = 0.005, absTol = 0.01) {
  const ok = Math.abs(got - want) <= Math.max(Math.abs(want) * relTol, absTol);
  if (!ok) fail++;
  console.log(`${ok ? 'pass' : 'FAIL'}  ${name}: got ${got}, want ${want}`);
}

const r = compute(DEFAULTS);
near('prelims', r.prelims, 200);
near('full UAs', r.full, 490);
near('total', r.total, 690);
near('in-house', r.inHouse, 414);
near('in-house full', r.inHouseFull, 294);
near('tests per assay', r.testsPerAssay, 474.7);
near('d', r.d, 23.735);
near('S', r.S, 577.3);
near('controls share', r.controlsShare, 0.0843);
[2.53, 1.05, 1.69, 10.53].forEach((w, i) => near(`months per kit ${r.kits[i].id}`, r.kits[i].monthsPerKit, w));
near('cost per specimen', r.costPerSpecimen, 2.219);
near('batch interval', r.batchInterval, 3.74);
near('average wait', r.avgWait, 1.87);
near('run hours', r.runHours, 12.0);
near('P(fault)', r.pFault, 0.2134);
near('delayed per batch', r.delayedPerBatch, 5.87);
near('delayed per month', r.delayedPerMonth, 31.4);
near('overhead share', r.overheadShare, 0.0833);

const b = compute({ ...DEFAULTS, batch: 100 });
near('batch 100 overhead share', b.overheadShare, 0.0476);
near('batch 100 run hours', b.runHours, 21.0);

if (r.kits.filter((k) => k.longLife).map((k) => k.id).join() !== 'sv') { fail++; console.log('FAIL  long-life flag should be validity only'); }

console.log(fail ? `${fail} failed` : 'all passing');
process.exit(fail ? 1 : 0);
