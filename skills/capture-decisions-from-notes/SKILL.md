---
name: capture-decisions-from-notes
description: Extract settled decisions, open questions, action items, owners, and exact source spans from messy notes that mix ideas with commitments. Skip verbatim transcript requests.
---

# Capture Decisions From Notes

Separate actual commitments from brainstormed ideas in meeting or working notes, linking every item back to its source span.

## When to Use

- Raw meeting notes, chat logs, or working scratchpads mix speculation, objections, and finalized agreements.
- A team needs a clear record of what was actually decided vs. what remains open.

Do not use this workflow when the user asks for a verbatim transcript or unedited copy of the original notes.

## Steps

1. **Scan for commitment vs. exploration.** Distinguish binding choices ("agreed", "we will", "decided") from tentative ideas ("maybe", "could we", "what if") and unresolved objections.
2. **Extract settled decisions.** List each decision as one concrete statement, recording who approved it if stated and any attached conditions.
3. **Separate open questions.** Capture unresolved disagreements, unconfirmed assumptions, and deferred choices without silently promoting them to decisions.
4. **Extract action items with owners.** List concrete next actions with explicit owner and due date or trigger; mark owner as `unassigned` when the notes do not name one instead of guessing.
5. **Attach source spans.** Link every decision, open question, and action item to the exact line numbers, timestamps, or quoted short phrases in the source notes.

## Output Format

- **Decided:** Numbered decisions with conditions and source spans.
- **Open Questions:** Unresolved items with source spans.
- **Action Items:** Task, owner (or `unassigned`), deadline/trigger, and source span.

## Quality Checks

- **Source check:** Verify every entry maps to an actual span in the source notes and no speculative idea was promoted to `Decided`.
- **Owner check:** Confirm unassigned tasks stay labeled `unassigned` rather than inferred from who spoke nearby.
- **Completeness check:** Re-scan the notes for negative constraints or late reversals ("actually, wait on X") that override earlier paragraphs.
