---
name: audit-a-template
description: Stress-test a reusable template with two representative fills and one awkward edge case to expose stale defaults, placeholder leaks, and brittle formatting. Skip one-off instances.
---

# Audit a Template

Catch broken placeholders, hardcoded leftovers, and layout or logic failures in reusable templates before teams multiply them.

## When to Use

- A prompt, email, PR checklist, config file, or document template will be reused across multiple future cases.
- You want proof that placeholders, conditional sections, and defaults hold up outside the author's original example.

Do not run a multi-case template audit when the user needs only one final filled-out message or document and will not reuse the template.

## Steps

1. **Inspect raw template structure.** List every placeholder, optional block, default value, and embedded instruction or comment.
2. **Run two representative fills.** Fill the template completely for two realistic but different normal scenarios (for example, small routine case vs. multi-item case) to verify defaults and wording generalize.
3. **Run one awkward edge-case fill.** Test a stressful case such as missing optional fields, empty lists, unusually long names, pluralization ("1 item" vs. "0 items"), or sensitive/internal notes that must not appear in output.
4. **Scan for stale defaults and leaks.** Check all three filled outputs for unreplaced tokens (`{{...}}`, `TODO`), leftover project-specific names/dates/URLs, or internal guidance comments leaking into recipient-facing text.
5. **Report targeted fixes.** List each defect found with the exact placeholder or section to change so the template passes all three fills.

## Output Format

- **Representative Fill 1 & 2:** Realistic filled outputs (or summarized diffs if long).
- **Awkward Edge Case Fill:** Stress-test fill and where structure or grammar breaks.
- **Defects Found:** Stale defaults, unreplaced tokens, leaked instructions, or missing conditional guidance.
- **Recommended Template Fixes:** Minimal concrete edits.

## Quality Checks

- **Coverage check:** Confirm at least two distinct normal scenarios and one awkward case were actually instantiated, not merely described abstractly.
- **Leak check:** Verify no placeholder syntax, author notes, or stale hardcoded dates/names survive in any filled output.
- **Reuse check:** Confirm proposed fixes make the template simpler and safer without adding unnecessary fields.
