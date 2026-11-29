---
name: validate-windows-release
description: "Use when an owned Windows build, installer or script needs release evidence tying signature, launch, upgrade, uninstall and recovery to one artifact and an approved guest. Skip for general app debugging or for signing setup."
---

# Validate Windows Release

Decide whether release evidence for an owned Windows artifact is complete and consistent. Each check stays independent; one passing check never covers another.

## Bind first
Record artifact SHA-256, version, approved guest or host identity, and run identifier. Every receipt must name the same artifact hash and guest. A receipt for another hash, host or an earlier run is `stale` and cannot pass.

## Independent checks
- `signature`: publisher, SHA-256 digest, timestamp, verification result on the final artifact.
- `launch`: fresh run on the bound guest, plus Windows policy event result.
- `upgrade`: prior version to candidate, data preserved.
- `uninstall`: removal leaves no unexpected residue.
- `recovery`: failed or interrupted install recovers cleanly.

Statuses: `pass`, `fail`, `stale`, `missing`, `not-applicable` (with reason).

## Tools and fallback
Check the registry for WinRunReceipt (signature, launch and policy event agreement) and the factory release rehearsal commands. If unavailable, record manual observations with the same fields and mark them unverified.

## Boundaries
Use the existing approved signing identity only. Do not create certificates, change trust stores, weaken Defender, SmartScreen or application control, or publish. Self-signed trust is not public trust; say so. Do not run unapproved code on the host.

## Output
A table of the five checks with status and receipt hash, an overall `ready`, `not-ready` or `incomplete`, and the smallest complete native acceptance set still missing.

## Measurements
Record observed reruns, elapsed time and follow-up passes. Mark unmeasured values `missing`.
