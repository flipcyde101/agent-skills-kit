---
name: prepare-a-delivery
description: Package final deliverable files for a recipient by checking the selected set, verifying actual exported artifacts, and writing one clear recipient-ready handoff. Skip early brainstorms.
---

# Prepare a Delivery

Ensure the exact files handed to a recipient are complete, readable, properly named, and free of draft leftovers before delivery.

## When to Use

- Final artifacts (reports, archives, builds, datasets, or docs) are ready to hand off to a client, stakeholder, or downstream team.
- Multiple revisions or scratch files exist in the workspace and only the verified final set should be delivered.

Do not use this packaging checklist during an early brainstorm when no deliverable files exist yet.

## Steps

1. **Confirm the intended deliverable list.** List every file selected for the recipient alongside its expected role and format, checking that no draft, scratch, or duplicate version slipped into the selection.
2. **Verify actual exported artifacts.** Inspect the exported files on disk directly (non-empty size, valid format/schema, readable open/parse check, expected digest or version) rather than assuming a build or export succeeded.
3. **Check recipient usability and hygiene.** Verify filenames are clear, internal-only notes or secrets are absent, and any required instructions or entry points match the exact delivered filenames.
4. **Flag any missing or unverified item.** If a promised artifact or check is incomplete, surface it explicitly instead of shipping a partial handoff silently.
5. **Write one recipient-ready handoff.** Draft a concise cover note listing delivered files, what each contains, any verified checks or known limitations, and the recipient's next step.

## Output Format

- **Selected File Manifest:** Exact filename, format/size or digest check, and verification status.
- **Export Verification:** Actual checks run on the final exported artifacts.
- **Recipient Handoff Note:** Ready-to-send summary with contents, usage entry point, and any caveats.

## Quality Checks

- **Artifact check:** Confirm checks were run on the final exported copies, not earlier intermediate sources.
- **Hygiene check:** Verify zero scratch files, temporary backups, or unredacted internal paths/notes remain in the delivery set.
- **Readback check:** Confirm every filename mentioned in the handoff note matches the delivered files verbatim.
