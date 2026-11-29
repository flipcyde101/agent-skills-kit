---
name: design-regression-controls
description: "Use when a bug fix needs before/after proof: derive one identical failing case for the base and candidate plus a known-good control, and separate setup failures from the intended assertion. Skip for general test writing or flaky-test hunts."
---

# Design Regression Controls

Produce defensible before/after evidence for one fix. Pick the matching tool from the shared personal dev toolkit registry (ReproKit for recorded functional evidence, Regression Proof for pinned before/after comparison). Otherwise record the same fields by hand and say so.

## Minimum evidence
- Exact base revision, candidate revision and the test or scenario identity (same command, same inputs, same environment on both sides).
- Result of the failing case on base and on candidate.
- Result of a known-good control (a case unrelated to the fix that should pass on both sides).
- For each run: the phase reached and the native exit or assertion message.

## Decide
- `PROVEN`: the identical case fails on base at the intended assertion, passes on candidate, and the control passes on both.
- `INVALID_SETUP`: the base run fails before the assertion (import, fixture, build, missing prerequisite). A setup error is not a regression failure; fix the prerequisite, then rerun.
- `NO_DISCRIMINATION`: the case passes on base, or passes regardless of the change (always green, no assertion). Reject it and design a case that fails on base first.
- `CONTROL_BROKEN`: the control fails on either side. Treat the whole comparison as unreliable.
- `INCOMPLETE`: a side, revision or control is missing. Say what is missing; do not infer.

## Rules
- Never weaken the case to get a pass, and never change the case between base and candidate.
- Run only local, authorized code. This skill never builds exploits or runs against third-party targets.

## Output
Decision word, the two revisions, the three results (base, candidate, control), the reason for any rejection, and measurements: number of reruns needed to reach `PROVEN` and any setup-only reruns. Record unknown counts as missing, not zero. Planned savings are a hypothesis until measured.
