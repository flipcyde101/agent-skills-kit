---
name: close-task-storage
description: "Use when a finished job leaves caches, replay files, scratch folders or worktrees and each must be judged for removal with provenance, dependency and containment checks. Skip for deleting user files or unrelated disk cleanup."
---

# Close Task Storage

Decide, path by path, what a completed task may remove, keep, or record as blocked.

## Minimum evidence per path
- Exact literal path, resolved inside the authorized scratch or work area.
- Provenance: a creation record showing this task made it.
- Activity: no running process, open checkout, branch with unmerged or uncommitted work, or pending handoff depends on it.
- Reparse state: every path component from the authorized scratch root to the target, and whether the target contains any junction or symlink. Do not walk through a reparse point to check its target.

## Decisions
- `remove`: proven task ownership, inactive, inside scope, and a reparse-free path and tree.
- `keep`: active checkout, local changes, source, evidence, backups, credentials or unclear provenance. Give the reason.
- `blocked`: removal was rejected or cannot be verified. Log the exact path.
- `defer`: unknown activity; recheck at later closeout.

Never remove drive, profile, project, repository or backup roots. Never traverse a junction or symlink; judge the link itself, not its target.

## Tools and fallback
Check the registry for MemSentinel (headroom), TreeSweep (cache and checkout inventory, dry run first) and worktree-plan (classify supplied checkout observations). If unavailable, use a manual directory listing and record that no tool ran.

## Register
Record every rejected removal in the existing blocked cleanup register with exact path, rejection text, task, time, known bytes and evidence. Recording does not override the rejection.

## Output
Per-path decision table, then free space before and after as measured per drive, kept separate from estimated logical bytes. Unmeasured fields are `missing`.
