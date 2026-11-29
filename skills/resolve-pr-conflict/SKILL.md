---
name: resolve-pr-conflict
description: "Use when upstream and an open PR conflict: name the exact parents, preserve upstream tests and maintainer edits, pick focused revalidation and record the push strategy. Skip for fresh feature work or routine clean rebases."
---

# Resolve PR Conflict

Resolve one conflict without losing upstream or maintainer work. Use the shared personal dev toolkit registry (ConflictKit to pack and verify against the intended upstream ref, in an isolated worktree). Manual fallback: record the same facts from git output.

## Minimum evidence
- Upstream ref and its full SHA, PR head full SHA, merge base. Name all three.
- List of upstream test files and assertions touched since the merge base.
- Any maintainer commits or suggested edits on the PR branch.
- The conflicted hunks.

## Decide
- `RESOLVED_VERIFIED`: every upstream baseline test and assertion still present, maintainer edits kept, focused tests run on the resolved revision with a matching revision receipt.
- `DROPPED_ASSERTION`: any upstream assertion or test missing after resolution. Restore it before proceeding.
- `MAINTAINER_EDIT_LOST`: a maintainer commit's content is absent. Restore it.
- `WRONG_BASE`: the upstream ref or parents do not match what was named. Stop and re-pin.
- `NO_CONFLICT`: the PR merges cleanly. Do not rebase or rewrite history just because it is behind, unless the project requires it.
- `NEEDS_FULL_RUN`: the conflict touched shared code beyond the focused scope.

## Push strategy
Record the choice and reason: merge versus rebase, and ordinary push versus force. Force-push or history rewrite needs explicit approval and must use a lease against the observed remote head. Do not rebase when a merge keeps maintainer history and the project allows it. Never push to the default branch.

## Output
Parents (three SHAs), decision word, tests run with revision, push strategy and approval state. Measurements: recurrences of the same conflict and rebases avoided; mark unknown as missing.
