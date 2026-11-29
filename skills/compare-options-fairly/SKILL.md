---
name: compare-options-fairly
description: Compare candidate options using shared criteria, normalized units, explicit missing evidence, and a condition that flips the recommendation. Skip factual definitions with no choice.
---

# Compare Options Fairly

Evaluate competing choices on equal footing so hidden unit mismatches, missing measurements, or shifting assumptions cannot bias the decision.

## When to Use

- A choice depends on two or more candidates measured across different dimensions or units.
- Pricing tiers, runtimes, tools, vendors, or designs are being weighed against trade-offs.

Do not use this workflow when the user asks only for a factual definition or explanation of a single concept without choosing between candidates.

## Steps

1. **List candidates and decision scope.** Name each option being evaluated and the specific constraint or goal governing the choice.
2. **Define shared criteria and normalize units.** Pick the small set of criteria that actually matter (cost, latency, setup time, reliability, reversibility) and convert values into matching units (for example, monthly cost at the same volume, or milliseconds per request).
3. **Populate evidence and mark gaps.** Fill each candidate-criterion cell using observed values or cited sources. Mark unmeasured cells as `missing` instead of guessing or substituting marketing claims.
4. **Rank by weighted fit, not narrative.** Identify which candidate leads on verified criteria and note whether any `missing` cell could overturn that lead.
5. **State the flip condition.** Specify the concrete threshold, constraint change, or missing measurement that would switch the winner to another candidate.

## Output Format

- **Shared Criteria Table:** Candidates as rows, shared normalized criteria as columns, with `missing` noted explicitly.
- **Evidence Gaps:** Missing facts that affect the comparison and how to obtain them.
- **Leading Choice & Flip Condition:** Current recommendation and exact condition that changes it.

## Quality Checks

- **Unit check:** Confirm every numerical comparison uses identical denominators, time windows, and units across all candidates.
- **Fairness check:** Verify the same criteria and skepticism are applied to every candidate without dropping inconvenient trade-offs.
- **Readback check:** Confirm the stated flip condition is concrete enough to test rather than a vague caveat ("if requirements change").
