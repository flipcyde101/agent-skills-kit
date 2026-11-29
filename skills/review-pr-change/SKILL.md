---
name: review-pr-change
description: "Use when an independent reviewer receives a fixed PR or patch candidate and must tie each finding to the real hunk and a published requirement, keeping static findings separate from observed test failures. Skip for authoring fixes or for conflict resolution."
---

# Review PR Change

Review one fixed candidate with bounded context. Choose from the shared personal dev toolkit registry (Review Context for hunk bounds, ctx-pack with symbols-only first for focused context). Manual fallback: read the diff and the enclosing function, and record that no tool bounded the context.

## Minimum evidence
- Pinned candidate revision (full head) and base.
- The actual diff hunks and the enclosing function for each.
- The published requirement or issue text being checked, with source.
- Test receipts, if any, with revision and scope.

## Finding classes
- `STATIC`: reasoned from the hunk and requirement; no execution observed.
- `OBSERVED`: a test or run failure observed on this exact revision, with native exit or assertion text.
- `UNRELATED_FAILURE`: a failing test not touching the changed code or requirement; report it separately and do not count it as a finding against the change.
- `UNVERIFIED`: a suspicion with no hunk or requirement link; drop or label as a question.

## Rules
- Every actionable finding names file, hunk, the requirement it violates, and its class.
- If the head differs from the pinned revision, stop and report `STALE_HEAD`.
- Do not claim a regression from a failing test without checking it exercises the changed code.
- Keep the review read-only. Posting comments or changing the PR needs separate authorization.
- Do not write exploit or attack code; describe defensive impact only.

## Output
Verdict (`NO_FINDINGS`, `FINDINGS`, `BLOCKED`), the findings list with class, and the separate unrelated-failure list. Measurements to collect: review input bytes, number of valid findings, and the same for a full-context baseline when one exists. Unknown baselines are missing, not zero.
