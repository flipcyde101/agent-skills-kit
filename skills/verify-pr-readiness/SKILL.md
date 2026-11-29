---
name: verify-pr-readiness
description: "Verify that a reviewed pull request is ready to open or update by checking exact head alignment, diff hygiene, native test receipts, policy gates, and workflow triggers. Skip for mid-coding edits or comment replies."
---

# Verify PR Readiness

Confirm exact-revision evidence, diff hygiene, contributor policy, and workflow impact before opening or updating a pull request for ordinary engineering or personal OSS work.

## Minimum Evidence
- `proposedHead`, root `tree`, `baseRef`, `proposedRef`, local `HEAD`, scoped test receipts (with OS/lane and native exit), independent review receipt, contributor policy notes, and touched workflow files.

## Workflow and Registry Tools
Resolve tools through the shared Personal Dev Toolkit registry:
1. Run `prguard check --base <ref> --json` and `prguard run-ci --dry-run --json` from a clean checkout for CRLF drift, local path leaks, lockfile churn, debug artifacts, and CI commands. Manual fallback: inspect `git diff <base>...HEAD`, staged paths, secrets, and manifest scripts directly.
2. Run `evidence-freeze` (plus `evidencefit` or `evidence-match` for lane coverage) via `--input` to confirm required tests and independent review match `proposedHead`. Manual fallback: compare receipt commit hashes, environments, and native exit codes directly.
3. Inspect `.github/workflows` and branch rules on `proposedRef` for deploy, release, `pull_request_target`, force-push, disclosure, or CLA/DCO gates.

## Outcomes
- `ready_to_publish`: `proposedHead` matches local `HEAD`, required native/scoped tests, and review; hygiene and policy pass; workflow impact is routine CI.
- `hold_stale_head`: `proposedHead` diverges from tested or reviewed `head`.
- `hold_missing_evidence`: Required scope or required native OS receipt is absent, failed, or simulated only.
- `hold_workflow_or_policy_gate`: Deployment/release trigger, hygiene failure, force-push, human attestation, or unauthorized scope detected.
- `not_applicable`: Request only drafts replies or edits code without publishing.

## Boundaries, Output, and Measurements
Advisory check only: never push, open PRs, force-push, sign human CLA/DCO attestations, or target unauthorized systems. Output a readiness receipt with `decision`, `proposedHead`, `tree`, `proposedRef`, `hygieneStatus`, `evidenceStatus`, `policyStatus`, `workflowEffects`, and blockers. Record observed `repeatedChecksBefore`, `repeatedChecksAfter`, `staleReceiptsCaught`, and `prepDurationMs` (`null` when missing), separate from expected savings.
