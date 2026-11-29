---
name: review-eval-case
description: "Use when a coding benchmark or eval case needs a fair grader review, proving one scoring mechanism rejects a broken baseline and a plausible shortcut and accepts the reference patch. Skip for choosing models or reporting scores."
---

# Review Eval Case

Decide whether a benchmark case can be trusted to grade candidate work fairly.

## Minimum evidence
- Pinned case inputs: base revision, task statement, grader command and environment.
- Grader results for four probes using the same scoring mechanism: unmodified baseline, reference patch, a plausible shortcut, and an empty or no-op change.
- Assertion count and what each assertion checks.
- Where the reference solution lives relative to what the candidate can read.

## Verdicts
- `fair`: the same mechanism rejects the broken baseline, shortcut, and no-op. The reference passes, assertions exceed zero, and the leak check is clear.
- `reject-no-assertions`: grader passes with zero assertions or cannot fail.
- `reject-leak`: reference solution or grader metadata is reachable from candidate inputs or public export.
- `reject-shortcut`: a plausible shortcut passes.
- `reject-noop-passes`: an empty change passes.
- `reject-baseline-passes`: broken baseline passes.
- `reject-reference-fails`: reference patch fails.
- `inconclusive`: required probe, leak, or mechanism evidence is missing, or the environments differ. A directly observed leak or failing control still blocks use.

## Tools and fallback
Check the registry for CommitBench, eval-case-pack (public fields apart from grader metadata) and eval-failure-attribution (harness, assertion, timeout, skip). If unavailable, run the four probes manually with the authorized grader and record that.

## Boundaries
Use authorized, local or approved lab runs only. Do not contact paid or live services without authorization. Verdict stability is from repeats actually run; otherwise `missing`.

## Output
Probe table, verdict, leak check, and fixes needed. Record reviewer touches and verdict stability across repeats as measurements, not planned benefits.
