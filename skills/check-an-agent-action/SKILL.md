---
name: check-an-agent-action
description: Verify an agent-reported write or side effect that matters by reading back the exact destination and reconciling uncertain receipts before retrying. Skip action proposals not yet executed.
---

# Check an Agent Action

Confirm what actually changed at the destination before trusting an agent's completion report or blindly re-running a write.

## When to Use

- An agent reports it wrote a file, updated a record, posted a message, dispatched a job, or mutated state that matters.
- A tool call timed out, returned an ambiguous status, or left an uncertain receipt where retrying blindly could duplicate or corrupt work.

Do not run destination readback or receipt reconciliation when the agent is only proposing a plan and has not executed any action yet.

## Steps

1. **Confirm an action was attempted.** Check whether the agent actually executed or claimed a write; if it only proposed an action, review the proposal instead.
2. **Read back the exact destination.** Inspect the target directly (read the modified file, query the created record/ID, list the destination directory, or check the live resource state) rather than relying on the agent's summary text.
3. **Compare expected vs. observed state.** Verify content, identifiers, count, timestamp, or revision at the destination matches the intended change without partial writes or unintended edits.
4. **Reconcile uncertain receipts before any retry.** If the tool call failed mid-flight, timed out, or returned no receipt, check the destination first for partial or completed side effects; never blindly retry a non-idempotent write without checking whether the first attempt landed.
5. **Decide the safe next step.** Mark the action `verified`, `missing` (safe to run/retry), `partial/corrupted` (needs cleanup/repair first), or `duplicated`.

## Output Format

- **Claimed Action & Target:** What the agent reported and exact destination inspected.
- **Destination Readback:** Exact observed state from direct inspection.
- **Receipt Reconciliation:** Whether the attempt landed, partially landed, or failed, and whether retry is safe.
- **Status & Next Action:** `verified`, `missing`, `partial`, or `duplicated`, plus exact next step.

## Quality Checks

- **Directness check:** Confirm the verdict comes from reading the destination directly, not re-reading the agent's own completion message.
- **Retry-safety check:** Verify no retry is recommended on an uncertain receipt until destination state is inspected.
- **Scope check:** Confirm adjacent files or records at the destination were not accidentally overwritten or duplicated.
