---
name: verify-an-ai-answer
description: Audit an AI-generated answer that will guide a real decision by extracting material claims, citing primary evidence, labeling unverifiable claims, and running a contradiction check. Skip pure creative writing.
---

# Verify an AI Answer

Prevent unverified model claims from driving real technical, financial, or operational decisions.

## When to Use

- An AI-generated summary, diagnosis, or recommendation will inform a code change, architecture choice, purchase, or policy decision.
- Confidence in the generated prose is high, but citations or exact primary checks are missing.

Do not apply this workflow to purely creative writing, fiction, or brainstorming that makes no factual or operational claims.

## Steps

1. **Screen for decision-critical claims.** Extract every factual or operational claim whose accuracy would change the decision, preserving exact numbers, versions, dates, limits, and conditions.
2. **Gather primary evidence.** Check each material claim directly against primary sources (source files, actual command output, raw logs, official documentation, or direct measurements) rather than secondary summaries.
3. **Classify every claim.** Label each extracted claim explicitly:
   - **Verified:** Supported by an exact, inspected primary source (cite source and exact value/scope).
   - **Contradicted:** Refuted by primary evidence (cite what actually appears).
   - **Unverifiable:** No accessible primary evidence confirms or refutes it (state exact missing evidence).
4. **Run one concrete contradiction check.** Formulate and test the strongest counter-case, boundary condition, or alternative cause that would invalidate the answer's recommendation if true.
5. **Reconcile the decision.** State whether the original recommendation still holds once contradicted and unverifiable claims are removed or bounded.

## Output Format

- **Material Claims Table:** Claim, status (`verified` / `contradicted` / `unverifiable`), primary citation or gap.
- **Contradiction Check:** Exact counter-case tested and observed result.
- **Decision Impact:** Updated conclusion supported solely by verified evidence.

## Quality Checks

- **Source check:** Confirm every `verified` citation was directly inspected and matches the claim's exact scope, version, unit, and conditions without extrapolation.
- **Readback check:** Verify that no `unverifiable` claim is treated as confirmed in the final recommendation.
- **Contradiction check:** Confirm the counter-case tests a genuine failure mode or boundary rather than a trivial restatement of the claim.
