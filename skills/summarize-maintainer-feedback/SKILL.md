---
name: summarize-maintainer-feedback
description: "Use when a PR gets new comments, reviews or requested changes: dedupe requests already handled, find what is actually new and who owns it, and draft an attributable reply without sending it. Skip for opening PRs or sending any message."
---

# Summarize Maintainer Feedback

Turn a feedback stream into the smallest set of actionable items. Use the shared personal dev toolkit registry (PRPulse for the live PR state, Maintainer Coverage to map requests to current changed lines and receipts, Followup Journal for prior decisions). Verify live PR identity and head before relying on a snapshot. Manual fallback: read the thread and the journal by hand.

## Minimum evidence
- PR URL and current full head.
- Each comment or review with author, time and ID.
- Prior replies, journal entries and commits that may already address a request.

## Classify each item
- `DUPLICATE_HANDLED`: same request already answered or fixed at a recorded commit; cite it, no new work.
- `NEW_BLOCKER`: unresolved change request or failing required check; owner and next step named.
- `QUESTION`: needs an answer, not a code change.
- `COURTESY`: thanks or approval with no request; no work item.
- `UNCLEAR`: ambiguous; ask, do not guess.
- `STALE`: refers to an older head and no longer applies; verify before dropping.

## Rules
- Output one work item per distinct request, with owner.
- A reply is a draft only. Sending, resolving threads or pushing needs the existing approval for that action; state that boundary in the output.
- Attribute each item to its author and comment ID.
- Do not argue with or paraphrase away the maintainer's wording.

## Output
Ordered work items, handled duplicates with evidence, a draft reply per item needing one, and the approval state. Measurements: duplicate follow-ups avoided and items by class; unknown counts are missing.
