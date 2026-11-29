---
name: prepare-portfolio-proof
description: "Use when completed OSS or client-safe work is being written up as portfolio proof, with the contributor's role, scope, before/after and actual disposition taken from verified public data. Skip for marketing copy or unverified claims."
---

# Prepare Portfolio Proof

Write an accurate, privacy-safe record of finished work. Every claim needs a verified public source.

## Minimum evidence
- Public PR or issue URL, fetched live: state (open, merged, closed), author, reviewers, merge or close date.
- The contributor's role as shown by the record: author, co-author, reviewer, or unknown.
- Scope: files or behavior changed, from the actual diff.
- Before/after: a test or receipt for the exact revision, if one exists.

## Rules for status words
- Disposition is exactly what the live record says: `open`, `merged`, `closed-unmerged`. An open PR stays open; never write "shipped".
- Credit, outcome, impact or user counts without a source are `unknown`; leave them stated as unknown.
- Test claims name the revision and scope they covered.

## Exclusions
Keep out private paths, local usernames, credentials, client names or inputs, unpublished data and internal URLs. Redact rather than paraphrase if unsure; mark `omitted-private`.

## Tools and fallback
Check the registry for portfolio-proof-export (Markdown from supplied, independently verified facts) and prpulse for PR state. If unavailable, draft manually in the same fields and say so.

## Boundaries
Drafting does not authorize publishing or posting; publication needs separate approval.

## Output
Short Markdown: project, link, role, scope, before/after, disposition, evidence list, unknowns. Record prep time and evidence corrections made only when observed.
