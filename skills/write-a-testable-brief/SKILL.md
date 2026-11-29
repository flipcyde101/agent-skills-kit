---
name: write-a-testable-brief
description: Turn a vague deliverable or ambiguous completion criteria into bounded scope, one concrete input/output example, and observable completion evidence. Skip when done conditions are already explicit.
---

# Write a Testable Brief

Convert an underspecified task into a concise brief that any implementer and reviewer can evaluate identically without guessing hidden requirements.

## When to Use

- The request names a broad goal ("clean up the export", "make onboarding smoother") without boundaries or pass/fail criteria.
- Completion wording is subjective ("works well", "looks right", "ready to ship") rather than observable.

Do not rewrite a task that already states clear scope, concrete inputs/outputs, and explicit done conditions.

## Steps

1. **Locate the ambiguity.** Identify every undefined boundary, unspecified input/output shape, subjective phrase, or unstated dependency in the original request.
2. **Bound the scope.** State what the deliverable covers, what it explicitly excludes, and which caller or project constraints are fixed.
3. **Write one input/output example.** Provide a single representative example using safe synthetic or realistic input and the exact expected output or state change. Choose an example that distinguishes a passing result from a plausible near-miss.
4. **Define completion evidence.** Specify the exact observable proof required at handoff (such as a named command output, file artifact, schema check, or readback assertion) so pass/fail requires no interpretation.
5. **Surface blocking unknowns.** If two reasonable interpretations produce conflicting examples, record the smallest open question instead of silently picking one.

## Output Format

- **Scope:** In-scope work, explicit exclusions, and fixed constraints.
- **Example (Input -> Output):** One concrete case with exact expected fields or behavior.
- **Completion Evidence:** Specific checks or readbacks that prove the deliverable is done.
- **Open Decisions (if any):** Unresolved choices that would change the example.

## Quality Checks

- **Source check:** Re-read the original request to confirm all stated constraints and targets remain intact without inventing extra scope or unrequested approval gates.
- **Readback check:** Verify that two independent readers using only the brief would agree on whether the example and completion evidence pass.
- **Evidence check:** Confirm completion evidence names verifiable outputs rather than self-reported claims ("tested locally" without showing what ran).
