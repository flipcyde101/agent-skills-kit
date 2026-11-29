---
name: prepare-lab-test
description: "Prepare and seal a bounded lab test request by binding exact commit, tree, lockfile digests, locked profile, sandbox scope, runner OS, timeout, and prior attempt state. Skip for log triage or live submission."
---

# Prepare Lab Test

Assemble and validate a reproducible cloud-lab or qualified remote runner request packet for ordinary engineering, personal OSS, or permissioned synthetic test suites before execution handoff.

## Minimum Evidence
- `requestId`, approved source URL or bundle reference, 40-character `commit` and `tree` hashes, manifest and lockfile SHA-256 digests, locked `profile` and image digest, vetted argv command, target runner OS/session, sandbox identity, finite `timeoutSeconds`, and prior attempt history.

## Workflow and Registry Tools
Resolve tools through the shared Personal Dev Toolkit registry:
1. Validate the cloud-lab JSON request contract (using the lab offline `prepare.py validate` or `render` helper when present) with pinned commits, the selected profile’s locked install and script policy, bounded arguments, and restricted execution identity.
2. Run `request-seal` and `lab-packet-check` (plus `sandbox-contract` and `run-budget` when needed) via `--input` to confirm digest correspondence across request, artifacts, profile, and config. Manual fallback: check 40-char Git hashes, SHA-256 digests, argv bounds, runner OS, isolation rules, and build history directly.

## Outcomes
- `packet_sealed_ready`: Source, lockfiles, profile, argv bounds, isolation, timeout, runner OS, and terminal/empty prior history match.
- `reject_bundle_or_seal_mismatch`: Source bundle, commit/tree, or lockfile SHA-256 drifted after review or uses an unpinned ref.
- `reject_invalid_bounds_or_args`: Oversized build argument, unreviewed shell payload, unlocked install override, broad identity, or invalid timeout.
- `reject_wrong_runner`: Acceptance needs native Windows, macOS, GPU, or desktop UI while packet targets an incompatible lane.
- `hold_prior_attempt_active`: Matching build is still running or unreconciled.
- `not_applicable`: Request classifies finished CI logs or targets unauthorized/vulnerable external hosts.

## Boundaries, Output, and Measurements
Never submit builds, alter IAM, copy credentials, or package exploit/attack traffic. Emit `decision`, `requestId`, `commit`, `tree`, `profile`, `targetRunner`, `sealDigest`, `timeoutSeconds`, `priorAttemptStatus`, and rejection reasons. Record observed `labIntakeReturns`, `setupOnlyFailures`, `comparableCohortId`, and `prepDurationMs` (`null` when missing), separate from planned benefits.
