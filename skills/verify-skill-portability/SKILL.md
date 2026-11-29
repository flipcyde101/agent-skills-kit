---
name: verify-skill-portability
description: "Use when a skill is added or revised for another host and needs checks of invocation format, relative references, tool discovery, missing-tool fallback and exact replica drift. Skip for authoring a skill or editing live settings."
---

# Verify Skill Portability

Decide whether one canonical skill works on each declared host and whether replicas match it.

## Minimum evidence
- Canonical copy path and content hash; list of declared hosts and each replica path and hash.
- Frontmatter: only name (matches folder) and description.
- Every relative reference resolves inside the skill folder.
- For each host: how the skill is invoked and whether its loader was actually observed.
- Fallback text for each tool the skill names that a host may lack.

## Verdicts per host
- `loads`: loader observed reading this skill.
- `format-ok-unobserved`: structure valid, loader unobserved.
- `unsupported`: host documentation or supported capability readback establishes that no loader is available. Cite the evidence.
- `broken-reference`: a relative path is missing or points outside the folder.

## Replica status
- `identical`: hash equals canonical.
- `stale`: differs from canonical; report which file.
- `missing`: absent on a declared host.

## Tools and fallback
Check the registry for SkillSync (audit and diff portable directories) and ToolParity (host argument support). Use audit and diff only. Apply only with explicit authorization and a scoped target. Without tools, compare hashes and read references manually.

## Boundaries
Never rewrite live skill folders, user profiles or host settings. Markdown and fixtures never prove automatic loader discovery or real deployment; say so.

## Output
Host table, replica table, broken references, unsupported hosts with reasons, and next action. Counts of hosts checked and drift found are measurements only when run.
