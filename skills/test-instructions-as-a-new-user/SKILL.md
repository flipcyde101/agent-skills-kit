---
name: test-instructions-as-a-new-user
description: Walk through an executable guide from stated prerequisites with no unstated assumptions, pinpoint the first failing step, and verify a fix. Skip conceptual overviews.
---

# Test Instructions as a New User

Validate setup guides, runbooks, and tutorials strictly through what is written so hidden steps and broken assumptions fail visibly.

## When to Use

- A how-to guide, README quickstart, or onboarding doc is meant to be executed step by step by someone new to the project.
- You want to catch missing prerequisites, stale flags, or implicit local state before sharing the guide.

Do not use this workflow on drafts that are intentionally high-level conceptual overviews with no executable steps.

## Steps

1. **Confirm executable intent.** Check that the document claims to be a runnable walkthrough or setup procedure rather than a conceptual overview.
2. **Start from stated prerequisites only.** List only the tools, versions, files, permissions, and environment variables explicitly named in the guide. Treat unstated local state as absent.
3. **Execute or trace each step literally in order.** Follow commands, paths, and copy-pasted inputs verbatim without silently fixing typos, flags, or working directories.
4. **Stop at the first failing step.** Record the exact step number, command or action taken, expected outcome, and actual error or missing prerequisite that blocked progress.
5. **Verify a minimal correction.** Propose the smallest edit to the guide (or prerequisite list) and re-check that the corrected step and immediate follow-on step succeed cleanly.

## Output Format

- **Stated Prerequisites:** Exact setup assumed by the guide.
- **Walkthrough Trace:** Step-by-step pass/fail up to the first blocker.
- **First Failing Step:** Exact step, literal input, and failure reason (hidden assumption, wrong path, stale flag).
- **Verified Correction:** Minimal fix and confirmation that the step works after the change.

## Quality Checks

- **Literalness check:** Confirm no unstated environment variable, directory change, or prior build step was assumed silently.
- **Evidence check:** Verify the failing step cites exact observed output or exact missing symbol/path from the guide.
- **Continuation check:** Confirm the proposed correction actually resolves the failure without breaking the next step.
