---
name: resume-agent-task
description: "Handle 'catch me up' or 'is this PR still worth doing?' for existing work, including T3 threads without GitHub. Take over or resume interrupted agent jobs after a restart, quota hit or handoff. Skip fresh tasks and post-merge cleanup."
---

# Resume Agent Task

Honor the user's target, corrections, holds and limits on sources and actions.

- For a recap or advice on whether the work still makes sense, reassess and stop. No job ID or packet is required.
- For takeover, resume or retry eligibility, reconcile the prior attempt. An eligibility check or recommendation never authorizes action.
- Route new tasks and routine post-merge cleanup elsewhere (`not_applicable`).

## Catch up and reassess

Keep the recap read-only. Do not change files or refs, run tests, claim work, dispatch, post or trigger CI. Find tools in the Personal Dev Toolkit registry and check `--help` for read-only use. Inspect sources directly if a tool is absent or incomplete.

1. Recover the goal and last verified result from the thread. Check current files, commits, receipts, active owners, queued work and holds for changes outside the thread. For a T3 thread without a PR, use that evidence directly.
2. Use `prpulse catch-up` for one PR. Read the live PR, linked issue activity, reviews and CI. Check the repo, state, current head, actual target branch and its tip. Match CI to the head and unresolved reviews to the diff. Compare the patch with today's design, API, callers and tests even if it merges cleanly.
3. For related work, use `work-lineage` or trace issue links, claims, competing PRs and replacements manually. Verify coverage on the target. An open alternative can block work without resolving it. Verify release inclusion separately from merge.

Recommend **continue** if the goal remains unmet and the approach fits, **revise** if it needs to change, **wait** for a hold or overlapping active work, **already handled** if the requested result is proven, or **unknown** if decisive evidence is missing.

Give four short lines unless the user requests another format.

1. State the recommendation and the goal it addresses.
2. Cite current evidence and what changed since the last verified point.
3. Name any hold, uncertainty or limit of proof. Label stale or offline evidence.
4. Suggest one concrete next step or condition to recheck.

## Take over or resume

Recheck the target and holds as above. Recover the original goal, user corrections and what succeeded or failed in each attempt. Preserve prior work, source links, original authors and `Co-authored-by` trailers. A handoff cannot expand permission.

1. Check the job and prior attempt with `resume-guard`. Use `restart-reconcile` or `handoff-inbox` for returned artifacts. Manually inspect full runner history, submission receipts, queued turns and background processes if needed.
2. Check `handoffpack takeover --help` and use the command to compare the handoff with the current repository and worktree. For a manual comparison, check the branch, `git rev-parse HEAD 'HEAD^{tree}'` and `git --no-optional-locks status --short --untracked-files=all`. Inspect `git diff --cached`, `git diff` and relevant untracked files. Preserve edits and confirm ownership.
3. Carry proof only for matching head, tree, relevant working files and requested scope. Mark stale or missing proof explicitly, even at unchanged HEAD.

Choose the first applicable outcome. For eligibility alone, report it without assigning work, transferring context or starting a run.

- `hold_active_or_unreconciled` for active or queued attempts, uncertain submissions, incomplete history or outstanding holds. Require evidence the prior attempt ended or never started.
- `hold_dirty_writer_conflict` if overlapping edits or processes belong to someone else or ownership is unclear.
- `reconciled_complete` if a verified terminal receipt covers the requested result. Reuse it without relaunching.
- `resume_delta_only` if work remains, the source snapshot matches and the receiver confirms the prior packet's SHA-256 (`priorDigest`). Transfer only changes.
- `resume_repack_context` for changed source or an absent or mismatched digest. Use `handoffpack build`, `handoffpack verify` and `ctx-pack` or manually assemble and verify current scoped context.

Set `newSubmissionAllowed` to false on holds. Resume only when authorized and clear of holds. Keep `jobId` and assign one owner a fresh `attemptId` for the next unfinished step. Never duplicate a submission, authorize external writes or exploit workflows, or expose credentials or raw logs.

Report `decision`, `jobId`, prior and new `attemptId`, owner, `head`, `tree`, `contextTransferMode`, carried and invalidated receipts and one next step. Record observed `sourceReads`, `packetBytes`, `baselinePacketBytes`, `manualTouches` and `duplicateAttempts`. Keep missing values `null` and estimates separate.
