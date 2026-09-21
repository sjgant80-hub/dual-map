# dual-map — agent instructions

A dual-map decision gate: witness E-plus (evidence supporting an action) and adversary E-minus (evidence-supported ways it fails) that cannot average each other away — one severe well-supported failure blocks. Implements Gary Floyd's Dual-Map Ethical Reasoning v0.2.

## Boundaries

- Keep dual-map zero-dependency and deterministic. Do not add runtime dependencies.
- Every change to a source line must be covered by a test that fails when the line changes (witness gate).
- Do not skip, disable, or weaken a test to make the suite green. Fix the code or the test's premise.
- Structure and behaviour are gated by konomify; a change ships only when it stays konomified.
