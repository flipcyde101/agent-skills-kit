---
name: resolve-conflicting-instructions
description: Diagnose two directions that appear incompatible by proving whether an actual conflict exists, checking controlling authority, and surfacing the smallest missing decision. Skip when both can be met.
---

# Resolve Conflicting Instructions

Stop silent guesswork when rules, specs, or prompts collide by locating the real incompatibility and the authority that resolves it.

## When to Use

- Two instructions, policies, config rules, or user requests appear impossible to satisfy simultaneously.
- A task stalls because following one rule seems to violate another.

Do not force a conflict analysis when the two instructions operate on different objects, scopes, or phases and can both be satisfied cleanly.

## Steps

1. **Test whether both can actually be met.** Check target objects, scopes, timing, and conditions. If they apply to distinct files, fields, or steps, execute both and stop here.
2. **Pinpoint the exact contradiction.** Quote the two specific clauses that collide and show the concrete action or value where satisfying A breaks B.
3. **Check controlling authority.** Compare precedence across explicit hierarchy (safety/security rules > user request > project policy > local convention > template defaults, or newer explicit override > older general rule).
4. **Separate resolvable vs. tied conflicts.** If clear precedence settles the collision, follow the higher authority while preserving as much of the lower rule as does not conflict.
5. **Formulate the smallest missing decision.** If both sources hold equal authority or precedence is genuinely ambiguous, pause before guessing and ask the single narrowest question that resolves the tie.

## Output Format

- **Actual Conflict:** Exact colliding clauses and shared target where both cannot hold.
- **Controlling Authority:** Precedence check and which rule governs (or why authority is tied).
- **Resolution or Missing Decision:** Safe compliant path, or the smallest explicit question needed to proceed.

## Quality Checks

- **Scope check:** Confirm the two clauses truly target the same object or output rather than adjacent steps.
- **Source check:** Quote both instructions accurately without broadening or paraphrasing away conditions ("unless X").
- **Restraint check:** Verify no silent trade-off was chosen on an equal-authority tie without surfacing the decision.
