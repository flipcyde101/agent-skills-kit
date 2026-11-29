---
name: plan-an-undo
description: Prepare a reversible rollback plan before running a risky batch operation by capturing pre-state, previewing the undo, and verifying restoration on a sample. Skip read-only queries.
---

# Plan an Undo

Make sure a batch edit, migration, rename, or bulk update can actually be reversed cleanly before applying it broadly.

## When to Use

- A batch operation touches many files, records, configs, or permissions and would be costly or slow to reconstruct by hand.
- You need proven rollback mechanics before committing the full run.

Do not design a rollback plan for a pure read-only query, search, or inspection that mutates nothing.

## Steps

1. **Confirm state mutation.** Verify the operation creates, updates, deletes, or moves data. If it is strictly read-only, skip rollback planning.
2. **Capture exact pre-state.** Record the snapshot, backup location, version ID, or manifest of every target item before any write runs, including metadata (permissions, timestamps, ordering) that matters for restoration.
3. **Write and preview the undo procedure.** Spell out the exact reverse operation (not just "restore from backup") and dry-run or inspect which items and side effects it covers vs. what cannot be automatically undone (external notifications, purged logs).
4. **Verify restoration on an explicit sample.** Apply the operation to a bounded test sample or isolated copy, execute the undo steps on that sample, and read back the restored state against the captured pre-state.
5. **Define the abort trigger.** State the exact anomaly during the batch run (mismatch count, unexpected error, partial write) that halts progress and invokes the undo.

## Output Format

- **Pre-State Capture:** What snapshot/manifest is recorded and where it is verified.
- **Undo Preview:** Exact rollback steps and any non-reversible side effects.
- **Sample Restoration Proof:** Explicit sample tested, undo run, and pre/post diff confirming full recovery.
- **Abort Trigger:** Exact condition that stops the batch and triggers rollback.

## Quality Checks

- **Pre-state check:** Confirm the snapshot was captured and readable before the sample mutation ran.
- **Sample check:** Verify restoration was checked by reading back actual restored state, not merely assuming the undo command exited zero.
- **Side-effect check:** Confirm any irreversible external effects are listed explicitly upfront.
