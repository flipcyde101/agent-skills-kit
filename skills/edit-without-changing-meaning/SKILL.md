---
name: edit-without-changing-meaning
description: Copy-edit author-owned text containing facts or commitments while preserving exact meaning, then return a factual and tone preservation check. Skip when new arguments are requested.
---

# Edit Without Changing Meaning

Tighten clarity, grammar, or length in author-owned drafts without altering claims, obligations, scope, or voice.

## When to Use

- The user wants clarity, brevity, grammar, or flow improvements on text that contains commitments, technical facts, legal/policy terms, or exact numbers.
- Accuracy and authorial intent must remain untouched during editing.

Do not use this constraint set when the user explicitly asks to add new arguments, invent new content, or change the stance of the draft.

## Steps

1. **Inventory locked commitments and facts.** Before rewriting, list every number, date, condition, quantifier ("all", "only", "up to"), qualifier ("may", "must"), and named commitment in the original text.
2. **Identify the author's tone and audience.** Note formality, directness, and point of view so edits do not shift casual notes into stiff legalese or vice versa.
3. **Edit for structure and clarity only.** Shorten wordy phrasing, untangle syntax, and fix mechanics while keeping every locked fact, condition, and modality intact.
4. **Run a meaning-preservation diff.** Compare each edited sentence against the original inventory to verify no hedge was strengthened into a promise, no exception was dropped, and no causal link was altered.
5. **Report any forced ambiguity.** If a muddy sentence in the source has two distinct factual readings, keep the ambiguity visible or flag it instead of silently picking one meaning.

## Output Format

- **Edited Text:** Clean revised text ready to use.
- **Preservation Check:** Verification covering retained facts/numbers, preserved obligations/qualifiers ("must" vs. "may"), tone match, and any flagged source ambiguity.

## Quality Checks

- **Fact check:** Confirm every figure, date, identifier, and condition matches the source without rounding or dropping qualifiers.
- **Commitment check:** Verify obligations, disclaimers, and scope limits neither strengthened nor weakened.
- **Tone check:** Confirm voice and register still match the author's original draft.
