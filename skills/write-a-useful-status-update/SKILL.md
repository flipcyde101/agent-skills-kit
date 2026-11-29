---
name: write-a-useful-status-update
description: Summarize mixed activity for another reader by reporting what changed, verified evidence, unresolved issues, and needed actions. Skip requests for a raw audit inventory.
---

# Write a Useful Status Update

Turn scattered commits, logs, and task chatter into a short stakeholder update focused on verified state and next decisions.

## When to Use

- Mixed progress, partial checks, and open blockers must be communicated to a teammate, lead, or user.
- Raw activity logs are too noisy for the recipient to tell what is actually done vs. still at risk.

Do not use this workflow when the user explicitly requests a raw audit inventory, complete file list, or uncollapsed log dump.

## Steps

1. **Identify the recipient and purpose.** Focus on what the reader needs to know or act on next, dropping internal trial-and-error details that do not affect current state.
2. **State what actually changed.** Summarize concrete completed deliverables or state transitions concisely, avoiding vague "worked on X" phrasing.
3. **Attach verified evidence.** Cite exact observed checks, test outcomes, or readbacks that prove the change works; label unverified items explicitly as unverified rather than done.
4. **Surface unresolved issues.** List remaining failures, risks, partial scope, or dependencies honestly without burying them below optimistic framing.
5. **Specify needed action.** State exactly what decision, review, or unblock is requested from the recipient (or state `none` if purely informational).

## Output Format

- **What Changed:** Concrete completed updates since last checkpoint.
- **Verified Evidence:** Exact tests, counts, or readbacks observed (and any unverified gaps).
- **Unresolved Issues:** Open failures, blockers, or scope limitations.
- **Needed Action:** Specific ask, owner, and deadline (or `None`).

## Quality Checks

- **Evidence check:** Confirm no item is reported as complete unless directly backed by observed output; keep unrun checks explicit.
- **Signal check:** Verify every sentence informs the recipient about state, risk, or needed action without padding.
- **Readback check:** Confirm dates, counts, and blocker descriptions match the underlying logs or test output verbatim.
