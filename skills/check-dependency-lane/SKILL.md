---
name: check-dependency-lane
description: "Use when the lockfile, OS, libc, Node, Python or a native dependency differs between setup and execution, to find which package is active on the run lane and the precise drift. Skip for general install troubleshooting or version upgrades."
---

# Check Dependency Lane

Decide whether a dependency difference matters on the lane that actually runs. Use the shared personal dev toolkit registry (RepoDoctor for the checkout stack, Dependency Closure to trace a nominated package in a supplied lock graph and platform, Lock Lane Diff to compare inventories for one runtime and platform). Manual fallback: read the lockfile and the installed tree.

## Minimum evidence
- Setup lane and run lane: OS, libc, CPU arch, runtime version, package manager.
- Lockfile identity (digest or revision).
- The nominated package, and what is installed versus resolved on the run lane.
- The failure text, if any.

## Decide
- `NO_DRIFT_ACTIVE`: the lane differs, but the package that loads on the run lane matches the lock.
- `OPTIONAL_OTHER_PLATFORM`: an optional entry (for example a musl build) is absent on a glibc lane. Expected; not a failure.
- `MISSING_ACTIVE_BINARY`: the entry required for the run lane's platform is absent or not loadable. Real drift.
- `VERSION_DRIFT`: runtime or package version differs from the lock on the run lane.
- `LOCK_DRIFT`: the lockfile differs between lanes.
- `UNKNOWN`: the run lane was not observed. Do not infer from the setup lane.

## Rules
- Compare like with like: same runtime and platform on both sides.
- Do not edit lockfiles, install packages or change settings as part of the check; propose the narrow fix and wait.
- Treat a missing optional entry as noise unless the run lane needs it.

## Output
Decision word, the exact differing field and values, the active package, and the narrow next action. Measurements: setup reruns avoided, counted against paired receipts; unpaired counts are missing.
