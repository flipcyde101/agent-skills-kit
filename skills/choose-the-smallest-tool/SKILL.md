---
name: choose-the-smallest-tool
description: Compare manual execution, existing utilities, and new automation by setup cost and verification evidence for routine tasks with multiple routes. Skip when a mandatory tool is already named.
---

# Choose the Smallest Tool

Select the lightest execution route that satisfies reliability and repeatability needs without building unnecessary automation.

## When to Use

- A routine task can be done manually, with an existing utility, or by writing new automation, and the best route is undecided.
- Someone proposes building a script or pipeline for work that may not justify the setup and maintenance cost.

Do not run this comparison when the user has already mandated a specific tool or runtime.

## Steps

1. **Confirm route freedom.** Check the request for any required tool, command, or policy constraint; if a mandatory tool is already named, follow it directly.
2. **Measure the workload.** Record observed task frequency, input variability, error cost, and reversibility. Avoid justifying automation on hypothetical future scale alone.
3. **Compare the three routes on shared criteria.** Evaluate each route using setup effort, per-run effort, failure risk, and verification evidence:
   - **Manual:** Direct edit, single ad-hoc command, or short checklist.
   - **Existing utility:** Built-in CLI flag, standard library command, or an already verified helper in the workspace.
   - **New automation:** New script, template, or scheduled workflow that must be tested and maintained.
4. **Pick the smallest sufficient route.** Choose the lowest-complexity option whose error risk and verification evidence meet the task requirements.
5. **Define the step-up threshold.** State the concrete signal (such as observed repetition count, error rate, or time per run) that would justify moving up one tier later.

## Output Format

- **Workload Snapshot:** Frequency, variability, error cost, and reversibility.
- **Route Comparison:** Manual vs. existing utility vs. new automation across setup, per-run cost, failure modes, and proof.
- **Recommendation:** Smallest viable route and why higher tiers are deferred.
- **Upgrade Trigger:** Measurable condition for revisiting the choice.

## Quality Checks

- **Source check:** Verify that any cited existing utility actually exists in the current workspace or environment rather than assuming availability.
- **Readback check:** Confirm all three routes are judged on the same units and evidence, with no invented approval gates or biased scoring.
- **Constraint check:** Verify the recommendation honors every stated deadline, safety constraint, and fallback path.
