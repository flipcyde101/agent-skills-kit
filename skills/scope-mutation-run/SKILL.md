---
name: scope-mutation-run
description: "Use after automated tests changed and ordinary tests pass, to run a diff-scoped mutation check, prove which mutants actually ran and report timeouts and unsampled cases separately. Skip for first-time test runs or full-repo mutation campaigns."
---

# Scope Mutation Run

Check that changed tests catch changed behavior. Use the shared personal dev toolkit registry (Killdiff for diff-only mutation, GateBudget to see whether the run fits free space and runtime). Honor the registry's Git range, concurrency and reporting instructions. Manual fallback: say mutation was not run.

## Preconditions
- Ordinary relevant tests passed on the exact revision.
- A concrete implementation diff exists that the tests exercise. If only tests changed, find that diff; do not stage files to widen the run.
- Tests are local; no paid or live service.

## Decide
- `COVERED`: relevant mutants ran, all killed, no unexplained timeouts.
- `SURVIVOR`: at least one relevant mutant survived. Name the most important change.
- `NO_CANDIDATES`: zero mutants for the diff (for example a regex-only or non-code change). This earns no coverage; say so.
- `TIMEOUT`: runs timed out; they are inconclusive, never counted as killed.
- `PARTIAL`: the cap sampled fewer than all candidates. Report the unsampled count separately.
- `NOT_RUN`: a precondition or budget check failed.

## Rules
- Report counts separately: ran, killed, survived, timed out, unsampled.
- A pass in ordinary tests is not mutation coverage.
- Do not loosen tests to kill a mutant; any test change needs its own authorization.

## Output
Decision word, diff range, test command, counts, elapsed time, top survivor. Measurements: relevant mutant count and measured elapsed seconds. Unmeasured values are missing.
