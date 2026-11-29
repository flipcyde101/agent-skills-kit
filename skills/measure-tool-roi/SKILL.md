---
name: measure-tool-roi
description: "Use when a tool or workflow claims time, call or token savings and the claim must be tested on comparable same-scope work with denominators, missing fields kept missing. Skip for estimating future savings or tuning a tool."
---

# Measure Tool ROI

Test a savings claim; do not restate it. Use the shared personal dev toolkit registry only where compatible (AgentLog for scoped agent usage, factory attempt metrics, PrefixTrials or kvdiff-ledger for explicitly supplied cache observations). Manual fallback: a table of recorded job rows.

## Minimum evidence
- The claim, stated as a measurable quantity.
- A cohort: jobs with the same scope and comparable conditions for with-tool and without-tool arms, each with revision and job ID (anonymized is fine).
- Per job: human time, commands, provider calls, tokens, failures, each observed or marked missing.
- Denominators: jobs per arm and jobs with each field present.

## Decide
- `SUPPORTED`: comparable arms, adequate coverage of the measured field, difference in the claimed direction.
- `NOT_SUPPORTED`: comparable arms, difference absent or reversed.
- `BIASED_SAMPLE`: arms differ in scope, difficulty, selection or period; no end-to-end claim.
- `PARTIAL_LAYER`: evidence covers one layer only (for example cache-read hits). Report that layer and no end-to-end savings.
- `INSUFFICIENT`: too few jobs or too many missing fields.

## Rules
- Missing is not zero; report missing counts beside every figure.
- Planned or expected benefits stay in a separate list from measurements.
- A cache hit is not saved human time or total cost.
- Use only scoped, local logs; keep raw logs, tokens and credentials out of the report.

## Recurring-cost advisory (optional)
For a Toolkit Status review of a tool whose cost recurs and may overlap another tool, the optional [advisory script](scripts/roi-advisory.mjs) turns one explicit finite JSON file into a synthetic advisory. Run `node scripts/roi-advisory.mjs <input.json>` from this skill folder, or follow the same rules by hand. Examples are in `examples/` and checks in `tests/`. No dependencies, no network, no writes.
- Input: owning tool, candidate scopes, observation window (dates), measured recurring cost with unit and period, documented overlap with the scopes a replacement is confirmed to cover, measured usage with cohort coverage (present of total), and dated comparable entries.
- Output: status, window, cost and unit, overlap and uncovered scope, observed usage and cohort coverage, comparable entry count, evidence gaps.
- `insufficient`: any required field missing, wrong or non-finite, planned or estimated cost or usage, window under 14 days, cohort coverage under 0.8, or fewer than 5 comparable entries in scope and window. Missing is never read as zero.
- `no_candidate`: evidence is adequate but overlap is undocumented or partial, or measured cost is zero.
- `candidate_for_human_review`: adequate evidence, documented overlap covering every candidate scope, measured cost above zero. This is a prompt for a person, never a removal decision.
- The advisory never removes, disables or edits tools, profiles or config. The coordinator composes Toolkit Status.

## Output
Decision word, the claim, per-arm n and field coverage, measured deltas, missing fields, and what would change the decision. The result should be reproducible from the cohort table.
