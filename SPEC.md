# dual-map — specification

## Purpose

A dual-map decision gate: witness E-plus (evidence supporting an action) and adversary E-minus (evidence-supported ways it fails) that cannot average each other away — one severe well-supported failure blocks. Implements Gary Floyd's Dual-Map Ethical Reasoning v0.2.

## Contract

- **decide** — part of the dual-map public surface; deterministic, total (never throws).
- **escortPositive** — part of the dual-map public surface; deterministic, total (never throws).
- **negativeMap** — part of the dual-map public surface; deterministic, total (never throws).
- **seal** — part of the dual-map public surface; deterministic, total (never throws).
- **toaGate** — part of the dual-map public surface; deterministic, total (never throws).
- **verifyReceipt** — part of the dual-map public surface; deterministic, total (never throws).

## Guarantees

- **Deterministic** — the same input yields the same output on any machine, any run.
- **Total** — hostile or malformed input returns a defined value, never an exception.
- **Zero-dependency** — no third-party runtime code inside the trust boundary.

## Verification

The suite exercises the public surface directly and is mutation-checked: a change to any guarded line makes a
test fail. konomify admits dual-map only when both the structure rubric (acg-assessor) and the behaviour gate
(witness) pass.
