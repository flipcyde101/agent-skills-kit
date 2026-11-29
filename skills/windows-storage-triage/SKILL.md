---
name: windows-storage-triage
description: Diagnose low Windows disk space with MemSentinel and verify safe archive or cleanup candidates on local drives.
---

# Windows storage triage

1. Read current free bytes from Windows or MemSentinel. Compare the same volume and units across observations. Distinguish recent growth from large files that have been there a while.
2. Use daemon-backed MemSentinel history when available. If the MCP uses live fallback, check its configured pipe against the active daemon before drawing conclusions about history.
3. Identify exact candidate roots, known users, backup copies and reparse points. Count overlapping trees once. Never follow junctions or other reparse points during cleanup. Keep native chat and session state, live databases, VM disks, active workspaces and credentials in supported storage. Retire application history only after verifying the owner's required access workflow, full cohort and parent/child dependencies. A sample restore establishes only sampled coverage.
4. Estimate effects before any requested move or deletion. For approved archives, verify the private cloud object and its content against the source, plus the restore path before retiring originals. Prefer private, online-only Drive for finished deliverables and measure the local streaming cache separately.
5. Verify free bytes and source or destination state after each approved operation. Stop at OS or approval review refusals and preserve the affected data.
