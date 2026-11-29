---
name: screen-upstream-issue
description: "Screen a candidate open-source issue before dispatch by checking full discussion claims, contributor and AI rules, maintainer consent gates, and competing work. Skip for authored PR follow-ups or internal tasks."
---

# Screen Upstream Issue

Verify whether a proposed open-source issue is genuinely open for external contribution before assigning implementation work.

## Minimum Evidence
- Issue ID, formal `assignees`, full issue body and comments, upstream `baseSha`, captured contributor/PR/AI policy clauses, and referencing PRs or commits.

## Workflow and Registry Tools
Resolve tools through the shared Personal Dev Toolkit registry:
1. Run `oss-radar` (`--fixture` for offline snapshots, or live read-only mode only when authorized) to inspect watched issue and PR state without remote mutations.
2. Run `rules-delta` via `--input` to compare captured contributor, disclosure, and consent clauses and flag `unavailable` sources.
3. Run `work-lineage` via `--input` to surface explicit `claims`, `competingWork`, `replacements`, and `recordedDuplicates`. Manual fallback: read the full issue thread, contributor/AI guides at `baseSha`, and open/merged PR search results directly.

## Outcomes
- `eligible_for_dispatch`: Issue is reproducible, rules allow external patches, sources are captured, and zero formal/informal claims or competing patches exist.
- `hold_informal_claim_or_competing_work`: Empty `assignees`, yet an author/commenter stated active work, a maintainer invited another contributor, or an open/replacement PR or upstream fix exists.
- `hold_maintainer_consent_or_policy`: Rules require maintainer assignment/approval first, restrict AI-assisted patches, hit open-PR limits, or require human CLA steps.
- `hold_missing_rules_or_evidence`: Required policy files or comment pages are `unavailable`; keep unknown rules `unknown`.
- `not_applicable`: Request handles feedback on an already-opened authored PR or an owned internal task.

## Boundaries, Output, and Measurements
Strictly read-only: never post claim comments, open placeholder PRs, infer semantic duplicates without links, or scrape live hosts unauthorized. Output `decision`, `issueRef`, `upstreamBaseSha`, `informalClaims`, `competingWork`, `maintainerConsentState`, `unavailableSources`, and queue action. Record per-sample `sampleSize`, `eligibleCount`, `heldInformalClaimCount`, `heldPolicyCount`, and `duplicateStarts` (`null` when missing), separate from expected savings.
