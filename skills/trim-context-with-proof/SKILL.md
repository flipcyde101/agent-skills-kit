---
name: trim-context-with-proof
description: Condense long or repetitive handoffs into compact context and prove fidelity by replaying every decision, constraint, and open work item against the original. Skip if already compact and complete.
---

# Trim Context With Proof

Reduce handoff size without losing load-bearing facts by verifying every kept and dropped element against the original record.

## When to Use

- A thread summary, incident log, or project handoff is bloated with repetition, resolved chatter, or superseded drafts.
- A downstream reader needs the essential state quickly without reading hundreds of lines.

Do not trim material that is already compact, non-repetitive, and complete.

## Steps

1. **Verify trimming is warranted.** Inspect the source for genuine duplication, stale status updates, or off-topic chatter. If the source is already concise and complete, return it unchanged.
2. **Inventory load-bearing items.** Before deleting text, list all items from the original across five buckets:
   - Active decisions (and their rationale)
   - Hard constraints, prohibitions, and scope boundaries
   - Verified current state and exact artifact/file references
   - Open work, owners, and unresolved blockers
   - Exact identifiers (versions, IDs, commands, error codes)
3. **Draft the compact context.** Rewrite cleanly using short structured sections. Drop duplicate updates, dead-end exploration, and superseded instructions while keeping exact wording for constraints and identifiers.
4. **Replay against the original.** Walk each inventoried item from the original source and confirm how it appears in the trimmed version (kept verbatim, condensed with intact meaning, or explicitly noted as resolved/superseded).
5. **Flag any ambiguity.** If compressing two conflicting statements in the source required interpretation, surface the exact source tension instead of silently choosing one.

## Output Format

- **Compact Context:** Decisions, constraints, verified state, and open work.
- **Replay Proof:** Itemized check mapping original decisions, constraints, and open work to the compact output (or noting why a superseded item was omitted).

## Quality Checks

- **Source check:** Confirm every negative constraint ("never", "do not", "excluding") and open task from the original appears in the compact output with unchanged conditions.
- **Readback check:** Verify exact numbers, IDs, paths, and commands match the source verbatim and no ambiguous pronouns obscure ownership.
- **Size check:** Confirm the output is meaningfully shorter than the original without adding invented summaries or extra process gates.
