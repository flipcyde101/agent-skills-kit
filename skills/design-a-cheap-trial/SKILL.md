---
name: design-a-cheap-trial
description: Turn an untested improvement claim into one controlled trial with representative input, explicit pass threshold, and clear stop condition. Skip when results are already collected.
---

# Design a Cheap Trial

Test whether a proposed change actually improves outcomes before committing to a full migration or rollout.

## When to Use

- Someone claims a new tool, prompt, refactor, cache, or process will make work faster, cheaper, or more accurate, and no controlled test exists yet.
- You need fast evidence from a small bounded run before scaling effort.

Do not use this workflow when results are already collected and the user only wants interpretation of existing data.

## Steps

1. **Isolate the testable claim.** Rewrite the improvement claim as one measurable comparison against the current baseline (what metric moves, in what direction, and by how much).
2. **Pick one controlled case.** Keep everything else fixed (same data, environment, and operator) and vary only the proposed change against the baseline.
3. **Select a representative input.** Choose a small sample that includes at least one routine case and one awkward or failure-prone edge case so the trial does not cherry-pick easy wins.
4. **Set the pass threshold and budget.** Define the exact numeric or observable improvement required to adopt the change, plus the maximum time, runs, or spend allowed for the trial.
5. **Define the stop condition.** Specify the early-abort rule (safety issue, broken invariant, or cost/time cap) and what happens to the baseline if the trial stops or fails.

## Output Format

- **Hypothesis & Baseline:** Exact change tested and current baseline measure.
- **Controlled Case & Input:** Representative sample and variables held constant.
- **Pass Threshold:** Observable metric target that earns adoption.
- **Stop Condition & Budget:** Cap on effort/cost and immediate abort criteria.

## Quality Checks

- **Control check:** Confirm only the tested change differs between baseline and trial runs.
- **Bias check:** Verify the sample input includes realistic edge cases rather than only ideal synthetic inputs.
- **Finish check:** Confirm both pass and fail outcomes lead to a concrete decision without open-ended "needs more tuning" drift.
