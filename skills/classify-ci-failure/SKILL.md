---
name: classify-ci-failure
description: "Classify a failed or timed-out CI or lab receipt by reading the first causal phase and corroborated native exit once, then recommending one narrow next check. Skip for pre-run lab preparation or code edits."
---

# Classify CI Failure

Attribute a failed or timed-out CI or lab run from its receipt once before proposing code changes or reruns in ordinary engineering or personal OSS work.

## Minimum Evidence
- `buildId`, `expectedCommit`, observed receipt `commit`, `providerState`, step sequence, phase markers, log truncation status, native test exit marker, and any observed assertion.

## Workflow and Registry Tools
Resolve tools through the shared Personal Dev Toolkit registry:
1. Run `phase-triage` via `--input` on the receipt to separate `providerState`, `lastVerifiedPhase`, `failedPhase`, `testsReached`, and `nativeTest`.
2. Run `result-markers` via `--input` when synthetic phase, final-source, or native exit lines exist, checking provider corroboration and `expectedCommit`. Manual fallback: read ordered step statuses, first non-zero causal phase, and native test exit marker once from the raw receipt without re-running the suite.

## Outcomes
- `setup_failure`: Bootstrap, source check, or dependency install failed before tests started (`testsReached: "no"`, `nativeExit: null`). Next check targets the dependency or runner lane.
- `native_assertion_failure`: Setup completed on `expectedCommit`. A corroborated nonzero native exit has a recorded failing assertion. Check that assertion and the changed code.
- `native_failure_unclassified`: Tests exited nonzero and the cause is unknown. Preserve the exit and look for the first failure detail.
- `provider_timeout_or_infra`: Worker timed out, cancelled, or lost logs before a corroborated `nativeExit`; keep `nativeExit` as `null` (`unknown`) and check budget or sharding.
- `revision_or_marker_conflict`: Receipt commit mismatches `expectedCommit` or unauthenticated log markers contradict provider step state.
- `not_applicable`: No run has executed yet, or request prepares a new lab packet.

## Boundaries, Output, and Measurements
Never invent a missing exit code, trust uncorroborated stdout markers over a failed step, or trigger blind reruns. Output `decision`, `buildId`, `observedCommit`, `providerState`, `failedPhase`, `testsReached`, `nativeExit`, `causalSummary`, and `narrowNextCheck`. Record observed `timeToFirstActionableMs`, `logReadsCount`, and `blindRerunsAvoided` (`null` when missing), separate from hypothesized savings.
