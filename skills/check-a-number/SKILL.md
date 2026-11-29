---
name: check-a-number
description: Audit a potentially misleading quantity or rate by recomputing from raw source values, units, denominator, date window, and rounding. Skip wording-only edits with no numbers in scope.
---

# Check a Number

Verify reported metrics, rates, savings, or percentages from primary figures before citing or acting on them.

## When to Use

- A reported quantity, percentage, speed-up, or cost rate looks suspicious, lacks context, or will drive a decision.
- Two summaries cite conflicting figures for the same metric.

Do not use this workflow when the user asks only for phrasing or copy edits with no numbers, quantities, or rates in scope.

## Steps

1. **Locate the claimed figure and raw inputs.** Record the reported number verbatim alongside the raw numerator, denominator, and source record it came from.
2. **Verify units and scale.** Check whether inputs mix units (bytes vs. bits, KB vs. KiB, seconds vs. milliseconds, gross vs. net) and convert them to a single consistent unit before calculating.
3. **Inspect denominator and selection window.** Confirm what is included or excluded in the denominator (for example, all runs vs. completed runs, active users vs. total accounts) and check the exact start/end dates or timezone boundaries.
4. **Recompute from source and check rounding.** Perform the exact arithmetic from the raw numbers, compare full-precision and rounded values, and verify whether rounding or percentage-point vs. percent-change framing distorts the result.
5. **Report discrepancy or confirmed range.** State the recomputed value, every difference from the claimed figure, and any missing input that prevents exact verification.

## Output Format

- **Claimed vs. Recomputed:** Original figure and recomputed result side by side.
- **Audit Breakdown:** Source, units, denominator definition, date/timezone window, and rounding method.
- **Verdict & Caveats:** Confirmed, miscalculated, misleadingly framed, or `unverifiable` due to named missing inputs.

## Quality Checks

- **Source check:** Confirm raw inputs come from primary records rather than back-solving from another rounded summary.
- **Denominator check:** Verify percentage changes clearly distinguish relative percent change from absolute percentage-point shifts.
- **Readback check:** Re-check arithmetic step by step so every reported number matches the stated formula.
