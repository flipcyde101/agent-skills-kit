---
name: resume-agent-task
description: "Resume an interrupted agent job after a restart, quota hit, or handoff by reconciling prior run state, assigning one owner, and sending only changed context. Skip for fresh task intake or post-merge cleanup."
---

# Resume Agent Task

Reconcile prior run state before continuing an interrupted engineering or personal OSS job. Never start a second attempt from an uncertain submit or stale packet.

## Minimum Evidence
- `jobId`, prior `attemptId`, runner or thread history, checkout `head` and `tree` hashes, working-tree status, and prior packet SHA-256 digest.

## Workflow and Registry Tools
Resolve tools through the shared Personal Dev Toolkit registry:
1. Run `resume-guard` (plus `restart-reconcile` or `handoff-inbox` when return artifacts exist) via `--input` to verify prior attempt termination. Manual fallback: inspect live runner history and attempt records directly.
2. Check repository state with `handoffpack build --json` or `handoffpack verify`. Manual fallback: check `git rev-parse HEAD`, `git rev-parse HEAD^{tree}`, and `git status --short --untracked-files=all`.
3. Preserve verified completion for the requested revision and scope. For unfinished work, transfer only the delta if the receiver holds the matching `priorDigest`. If source moved, repack with `ctx-pack --symbols-only` or `--staged` and invalidate stale receipts.

## Outcomes
- `hold_active_or_unreconciled`: Prior run is live, queued, or has an unverified submit receipt (`newSubmissionAllowed: false`).
- `hold_dirty_writer_conflict`: Another writer still owns uncommitted edits or active processes.
- `reconciled_complete`: A verified terminal receipt covers the requested revision and scope. Reuse it.
- `resume_delta_only`: Work remains after the prior run ended and `priorDigest` matches. Assign one owner and new `attemptId`.
- `resume_repack_context`: Work remains after the prior run ended and the snapshot moved. Rebuild the packet and assign one owner.
- `not_applicable`: Fresh task intake or post-merge cleanup.

## Boundaries, Output, and Measurements
Never authorize duplicate submissions, external writes, exploit workflows, or credential/raw-log leaks. Output `decision`, `jobId`, prior and new `attemptId`, single owner, `head`, `tree`, `contextTransferMode`, carried vs invalidated receipts, and next step. Record observed `sourceReads`, `packetBytes`, `manualTouches`, `duplicateAttempts`, and `baselinePacketBytes` (`null` when missing), separate from hypothesized savings.
