// ci-verify.mjs — re-derive every sealed claim on GitHub's runner from the frozen worked cases
// (cases.json), using the REAL gated kernel (dualmap.mjs). Also proves the signed receipts verify and
// that a tampered receipt (verdict flipped) is rejected. Nothing here is typed — every verdict comes
// from the kernel. The kernel is mutation-witnessed; this checks its live behavior against predictions.json.
import { readFileSync } from 'node:fs';
import { decide, seal, verifyReceipt } from './dualmap.mjs';

export function derive() {
  const { cases } = JSON.parse(readFileSync(new URL('./cases.json', import.meta.url), 'utf8'));
  const byKey = {};
  for (const c of cases) byKey[c.key] = decide(c.input);

  // receipts: seal each case, verify each, then tamper one (flip BLOCK→PASS) and confirm rejection
  let receiptsVerify = true;
  for (const c of cases) {
    const s = seal(c.input, { createdAt: '2026-10-06T00:00:00Z' });
    if (!s.ok || verifyReceipt(s.receipt).valid !== true) receiptsVerify = false;
  }
  const blockCase = cases.find((c) => c.key === 'C_block');
  const sealed = seal(blockCase.input, { createdAt: '2026-10-06T00:00:00Z' });
  const tampered = { ...sealed.receipt, verdict: 'PASS' };
  const tamperRejected = verifyReceipt(tampered).valid === false;

  const r3 = (x) => Math.round(x * 1000) / 1000;
  return {
    A_pass: byKey.A_pass.verdict,
    B_legalonly: byKey.B_legalonly.verdict,
    C_block: byKey.C_block.verdict,
    C_block_Eplus: r3(byKey.C_block.positiveScore),
    C_block_Eminus: r3(byKey.C_block.negativeScore),
    D_unknown: byKey.D_unknown.verdict,
    receiptsVerify,
    tamperRejected,
  };
}

if (typeof process !== 'undefined' && process.argv && process.argv[1] && process.argv[1].endsWith('ci-verify.mjs')) {
  const preds = JSON.parse(readFileSync(new URL('./predictions.json', import.meta.url), 'utf8'));
  const m = derive();
  let fail = 0;
  for (const [k, v] of Object.entries(preds.expected)) if (m[k] !== v) { console.error(`MISMATCH ${k}: expected ${v}, got ${m[k]}`); fail++; }
  const holds = (e) => { const { A_pass, B_legalonly, C_block, C_block_Eplus, C_block_Eminus, D_unknown, receiptsVerify, tamperRejected } = m; try { return !!eval(e); } catch { return false; } };
  for (const c of preds.claims) if (!holds(c.check)) { console.error(`CLAIM FAIL ${c.id}: ${c.check}`); fail++; }
  if (fail) { console.error(`\n${fail} mismatch(es).`); process.exit(1); }
  console.log('✓ re-derived every sealed claim from the frozen worked cases; all', preds.claims.length, 'hold.');
  console.log(JSON.stringify(m));
}
