# dual-map

**Live · https://sjgant80-hub.github.io/dual-map/**

A dual-map decision gate: witness E⁺ (evidence supporting an action) and adversary E⁻ (evidence-supported ways it fails) that cannot average each other away — one severe well-supported failure **blocks**, and a perfect positive score can never buy it back. PASS / BLOCK / PENDING, with PENDING ("I don't know") a first-class verdict, and a self-verifying audit receipt. Implements Gary Floyd's Dual-Map Ethical Reasoning v0.2.

## What it is

dual-map is a deterministic, zero-dependency estate tool. A dual-map decision gate: witness E-plus (evidence supporting an action) and adversary E-minus (evidence-supported ways it fails) that cannot average each other away — one severe well-supported failure blocks. Implements Gary Floyd's Dual-Map Ethical Reasoning v0.2. It never throws on hostile input and
produces the same result on every machine.

## API

- `decide`
- `escortPositive`
- `negativeMap`
- `seal`
- `toaGate`
- `verifyReceipt`

## Verify

```bash
npm test
```

Every source line is guarded by a test (mutation-checked with witness). Structure and behaviour are gated by
konomify before this build joins the mesh.

## Credit

A faithful implementation of **Gary W. Floyd, Lumiea Systems Research Division — ThunderStruck Service LLC — "From GEP Stabilization to Dual-Map Ethical Reasoning," Derivation v0.2** — the positive/negative maps, the non-compensating (`max`) aggregator, the TOA hard gate, law-as-evidence (never the verdict), PASS/BLOCK/PENDING, the Tsallis escort weighting at the nominal Ethical baseline q_E,0 = 0.7 (a reproducible baseline, **not** a universal constant, per Gary), and the audit-receipt schema are all Gary's. Published as Open Defensive Prior Art. The kernel adds only an honest, gated implementation.

Powered by the Konomi architecture, created by Thomas Frumkin.

## License

MIT © 2026 sjgant80-hub
