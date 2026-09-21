# dual-map

A dual-map decision gate: witness E-plus (evidence supporting an action) and adversary E-minus (evidence-supported ways it fails) that cannot average each other away — one severe well-supported failure blocks. Implements Gary Floyd's Dual-Map Ethical Reasoning v0.2.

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

## License

MIT © 2026 sjgant80-hub
