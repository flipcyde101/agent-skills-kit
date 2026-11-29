---
name: turn-repeat-work-into-a-tool
description: Graduate recurring work with clear examples and measured friction into a small tool by defining a stable interface, fallback, first baseline, and maintenance decision. Skip rare tasks.
---

# Turn Repeat Work Into a Tool

Convert proven manual work into a durable utility only when examples, friction, and ownership justify maintaining code.

## When to Use

- The same manual task or ad-hoc command sequence keeps recurring with concrete past examples and measurable time or error friction.
- Input shapes are consistent enough to formalize into a narrow contract.

Do not build a tool for a rare or one-off task that lacks repeatable inputs and observed recurring friction.

## Steps

1. **Verify repetition and friction evidence.** Collect at least two or three real prior examples of the task and quantify the actual friction (time spent, error rate, manual lookup steps). If inputs vary wildly or recurrence is rare, keep it manual or a checklist.
2. **Define a stable, narrow interface.** Specify exact inputs, flags/options, output shape (human summary and structured JSON if useful), and explicit error/unknown handling before writing implementation code.
3. **Preserve a clear fallback.** Document the simple manual or existing-CLI fallback so users are never stuck if the tool encounters an unsupported edge case or fails.
4. **Set the first working baseline.** Define the smallest useful first version tested against the real collected examples (including one malformed or edge input), leaving nice-to-have features out.
5. **Make the maintenance decision explicit.** Name who owns fixes, where the tool lives, and the condition under which the tool should be retired or rewritten if requirements drift.

## Output Format

- **Friction & Examples Summary:** Real recurring cases and measured cost justifying the tool.
- **Stable Interface Contract:** Inputs, outputs, exit/error behavior, and out-of-scope cases.
- **First Baseline & Fallback:** Smallest v1 target with test cases, plus manual fallback route.
- **Maintenance Decision:** Owner, test/check expectation, and retirement trigger.

## Quality Checks

- **Evidence check:** Confirm justification cites actual observed examples and friction rather than hypothetical future reuse.
- **Interface check:** Verify inputs/outputs are concrete enough to write an automated test before implementing.
- **Scope check:** Confirm v1 stays narrow and includes an explicit manual fallback instead of absorbing unrelated edge cases.
