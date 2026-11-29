---
name: build-a-personal-runbook
description: Turn a repeatedly successful workflow into a single-page runbook with trigger, prerequisites, exact steps, observed failure mode, and recovery action. Skip one-off tasks.
---

# Build a Personal Runbook

Capture a proven repeatable procedure in one crisp reference page so future runs take minutes without re-discovering traps.

## When to Use

- A workflow has already succeeded multiple times and will be repeated by you or someone else later.
- Past runs exposed quirks, ordering rules, or failure modes worth preserving.

Do not write a runbook for a one-off task that has no repeatable workflow or recurring trigger.

## Steps

1. **Confirm repeatability.** Verify the procedure has a clear recurring trigger and ran successfully at least once recently; skip if it is a unique one-time fix.
2. **Define trigger and prerequisites.** State exactly when to run the procedure, required tools/permissions/inputs, and what pre-check confirms it is safe to start.
3. **Write minimal ordered steps.** Record only the exact verified commands, inputs, and expected checkpoints needed to complete a normal run, keeping the whole runbook concise enough to fit on one readable page.
4. **Document observed failure and recovery.** Capture at least one failure mode actually seen during past runs (exact symptom or error) alongside the verified recovery or rollback step, rather than inventing hypothetical errors.
5. **Add a post-run verification check.** Name the single readback or assertion that proves the run finished cleanly.

## Output Format

- **Trigger & Prerequisites:** When to run and exact required environment/inputs.
- **Ordered Steps:** Short numbered steps with expected checkpoints.
- **Observed Failure & Recovery:** Real symptom seen and exact recovery action.
- **Done Check:** Final verification readback.

## Quality Checks

- **Conciseness check:** Confirm the entire runbook stays focused on one page without sprawling background essays.
- **Reality check:** Verify every command, flag, and failure mode reflects observed runs rather than untested memory.
- **Portability check:** Confirm machine-specific private paths or raw credentials are replaced with clear placeholders or relative paths.
