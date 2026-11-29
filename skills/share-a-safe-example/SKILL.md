---
name: share-a-safe-example
description: Sanitize an example or exported artifact for sharing outside its original scope, preserve the intended evidence, and inspect the actual shareable contents. Skip approved-audience raw use.
---

# Share a Safe Example

Produce a realistic external or cross-team sample from real data without leaking secrets, PII, or proprietary details, and without breaking the bug or schema being demonstrated.

## When to Use

- Real logs, database rows, payloads, or configs must be shared in a bug report, doc, test fixture, or external chat outside their original access scope.
- Naive find-and-replace could break foreign keys, format validation, or the exact symptom you need to demonstrate.

Do not alter or synthesize a sample when the raw source is explicitly intended to stay inside its already-approved audience.

## Steps

1. **Confirm audience crossing.** Verify the destination is outside the source's authorized audience and identify which fields are sensitive (secrets, tokens, emails, IPs, names, internal URLs, private paths, proprietary values).
2. **Replace sensitive fields deterministically.** Swap sensitive values with clearly synthetic equivalents (for example, `tok_example_01`, `user_a@example.test`, `org-101`) rather than deleting fields that affect schema or bug reproduction.
3. **Preserve useful relationships.** Maintain referential integrity (matching IDs across parent/child records), data types, nullability, encoding, length/shape characteristics, and the exact failing or interesting pattern.
4. **Scan for indirect leaks.** Check timestamps, error stack paths, base64 payloads, query strings, and comments where sensitive values often hide outside labeled secret fields.
5. **Preview the exact shareable sample.** Output the complete sanitized artifact ready to copy, plus a short checklist confirming what was replaced and what structural properties were preserved.

For HTML, PDFs, archives, trace exports, or media, inspect the final artifact's
underlying contents as well as its visible appearance. A blur, overlay,
cropping instruction, hidden layer, attachment, metadata field, or encoded
image can leave the original data recoverable. Use a bounded, format-aware
inspection, including embedded resources where supported; do not extract
untrusted archives outside an isolated task directory or follow links.
For a redaction feature or recurring export workflow, exercise a synthetic
canary and an unredacted positive control. Check for the known text and
original asset bytes or decoded payload where applicable, and verify the
redacted result still serves its intended purpose. Record the exact artifact,
formats, layers, canaries and methods checked. If a layer cannot be inspected,
keep it unverified and do not present a visual inspection as proof of removal.

For a Traceguide standalone HTML file, use the existing export proof contract.
Read the saved HTML as text and inspect the renderer payload without running
scripts. Decode supported inline raster frames and compare their bytes with the
known synthetic image SHA-256. Verify that the unredacted control contains both
the text and image canaries. Confirm that the corrected export retains the
walkthrough. Report unknown formats and unsupported layers explicitly. This
check does not establish that transformed images, OCR text, attachments or
external URLs are clear.

## Output Format

- **Exact Shareable Sample:** Complete redacted/synthetic snippet ready to share verbatim.
- **Sanitization & Integrity Check:** Fields replaced, zero-secret scan result, and relationships/symptoms verified intact.

## Quality Checks

- **Leak check:** Report which patterns, known values, embedded resources and formats were checked, including encoded strings or comments where supported. Absence of known matches is not proof that all sensitive data has been removed.
- **Fidelity check:** Verify foreign keys, types, nulls, and the target edge case or error shape still work identically to the original.
- **Readback check:** Confirm the preview output is exact and complete with no hidden unredacted excerpts.
