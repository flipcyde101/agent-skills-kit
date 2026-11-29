# agent-skills-kit

41 portable agent skills, each a folder with a `SKILL.md` that Codex, Claude Code and other skill-aware agents can load. They cover open-source PR work, CI and eval review, and everyday writing and decision tasks. Every skill says when to use it and when to skip it.

```bash
git clone https://github.com/flipcyde101/agent-skills-kit.git
cd agent-skills-kit
node bin/agent-skills-kit.mjs --list              # names and one-line descriptions
node bin/agent-skills-kit.mjs show plan-an-undo   # print one SKILL.md
```

To install a skill, copy its folder into your agent's skills directory, for example `~/.codex/skills/<skill>` or `~/.claude/skills/<skill>`. `node bin/agent-skills-kit.mjs path <skill>` prints the folder to copy.

## Engineering workflow skills

| Skill | Use it to |
|---|---|
| [check-an-agent-action](skills/check-an-agent-action/SKILL.md) | Verify an agent-reported write or side effect that matters by reading back the exact destination and reconciling uncertain receipts before retrying |
| [check-dependency-lane](skills/check-dependency-lane/SKILL.md) | Use when the lockfile, OS, libc, Node, Python or a native dependency differs between setup and execution, to find which package is active on the run lane and the precise drift |
| [classify-ci-failure](skills/classify-ci-failure/SKILL.md) | Classify a failed or timed-out CI or lab receipt by reading the first causal phase and corroborated native exit once, then recommending one narrow next check |
| [close-task-storage](skills/close-task-storage/SKILL.md) | Use when a finished job leaves caches, replay files, scratch folders or worktrees and each must be judged for removal with provenance, dependency and containment checks |
| [design-regression-controls](skills/design-regression-controls/SKILL.md) | Use when a bug fix needs before/after proof: derive one identical failing case for the base and candidate plus a known-good control, and separate setup failures from the intended assertion |
| [google-flow-launch-demos](skills/google-flow-launch-demos/SKILL.md) | Create short software launch demos with artwork from Google Flow, real product output, matching posters, and copy for review |
| [measure-tool-roi](skills/measure-tool-roi/SKILL.md) | Use when a tool or workflow claims time, call or token savings and the claim must be tested on comparable same-scope work with denominators, missing fields kept missing |
| [prepare-lab-test](skills/prepare-lab-test/SKILL.md) | Prepare and seal a bounded lab test request by binding exact commit, tree, lockfile digests, locked profile, sandbox scope, runner OS, timeout, and prior attempt state |
| [prepare-portfolio-proof](skills/prepare-portfolio-proof/SKILL.md) | Use when completed OSS or client-safe work is being written up as portfolio proof, with the contributor's role, scope, before/after and actual disposition taken from verified public data |
| [rehearse-workflow-recovery](skills/rehearse-workflow-recovery/SKILL.md) | Use when an n8n or other owned workflow changes a retry, claim, dedupe or side effect and duplicate delivery, transient failure and restart need rehearsal on synthetic events |
| [resolve-pr-conflict](skills/resolve-pr-conflict/SKILL.md) | Use when upstream and an open PR conflict: name the exact parents, preserve upstream tests and maintainer edits, pick focused revalidation and record the push strategy |
| [resume-agent-task](skills/resume-agent-task/SKILL.md) | Resume an interrupted agent job after a restart, quota hit, or handoff by reconciling prior run state, assigning one owner, and sending only changed context |
| [review-browser-evidence](skills/review-browser-evidence/SKILL.md) | Use when a UI bug or fix depends on focus, hit or paint order, viewport, accessibility state or event timing and a screenshot, DOM dump or trace is offered as proof |
| [review-eval-case](skills/review-eval-case/SKILL.md) | Use when a coding benchmark or eval case needs a fair grader review, proving one scoring mechanism rejects a broken baseline and a plausible shortcut and accepts the reference patch |
| [review-pr-change](skills/review-pr-change/SKILL.md) | Use when an independent reviewer receives a fixed PR or patch candidate and must tie each finding to the real hunk and a published requirement, keeping static findings separate from observed test failures |
| [scope-mutation-run](skills/scope-mutation-run/SKILL.md) | Use after automated tests changed and ordinary tests pass, to run a diff-scoped mutation check, prove which mutants actually ran and report timeouts and unsampled cases separately |
| [screen-upstream-issue](skills/screen-upstream-issue/SKILL.md) | Screen a candidate open-source issue before dispatch by checking full discussion claims, contributor and AI rules, maintainer consent gates, and competing work |
| [summarize-maintainer-feedback](skills/summarize-maintainer-feedback/SKILL.md) | Use when a PR gets new comments, reviews or requested changes: dedupe requests already handled, find what is actually new and who owns it, and draft an attributable reply without sending it |
| [validate-windows-release](skills/validate-windows-release/SKILL.md) | Use when an owned Windows build, installer or script needs release evidence tying signature, launch, upgrade, uninstall and recovery to one artifact and an approved guest |
| [verify-an-ai-answer](skills/verify-an-ai-answer/SKILL.md) | Audit an AI-generated answer that will guide a real decision by extracting material claims, citing primary evidence, labeling unverifiable claims, and running a contradiction check |
| [verify-pr-readiness](skills/verify-pr-readiness/SKILL.md) | Verify that a reviewed pull request is ready to open or update by checking exact head alignment, diff hygiene, native test receipts, policy gates, and workflow triggers |
| [verify-skill-portability](skills/verify-skill-portability/SKILL.md) | Use when a skill is added or revised for another host and needs checks of invocation format, relative references, tool discovery, missing-tool fallback and exact replica drift |
| [windows-storage-triage](skills/windows-storage-triage/SKILL.md) | Diagnose low Windows disk space with MemSentinel and verify safe archive or cleanup candidates on local drives |

## General skills

| Skill | Use it to |
|---|---|
| [audit-a-template](skills/audit-a-template/SKILL.md) | Stress-test a reusable template with two representative fills and one awkward edge case to expose stale defaults, placeholder leaks, and brittle formatting |
| [build-a-personal-runbook](skills/build-a-personal-runbook/SKILL.md) | Turn a repeatedly successful workflow into a single-page runbook with trigger, prerequisites, exact steps, observed failure mode, and recovery action |
| [capture-decisions-from-notes](skills/capture-decisions-from-notes/SKILL.md) | Extract settled decisions, open questions, action items, owners, and exact source spans from messy notes that mix ideas with commitments |
| [check-a-number](skills/check-a-number/SKILL.md) | Audit a potentially misleading quantity or rate by recomputing from raw source values, units, denominator, date window, and rounding |
| [choose-the-smallest-tool](skills/choose-the-smallest-tool/SKILL.md) | Compare manual execution, existing utilities, and new automation by setup cost and verification evidence for routine tasks with multiple routes |
| [compare-options-fairly](skills/compare-options-fairly/SKILL.md) | Compare candidate options using shared criteria, normalized units, explicit missing evidence, and a condition that flips the recommendation |
| [design-a-cheap-trial](skills/design-a-cheap-trial/SKILL.md) | Turn an untested improvement claim into one controlled trial with representative input, explicit pass threshold, and clear stop condition |
| [edit-without-changing-meaning](skills/edit-without-changing-meaning/SKILL.md) | Copy-edit author-owned text containing facts or commitments while preserving exact meaning, then return a factual and tone preservation check |
| [plan-an-undo](skills/plan-an-undo/SKILL.md) | Prepare a reversible rollback plan before running a risky batch operation by capturing pre-state, previewing the undo, and verifying restoration on a sample |
| [prepare-a-delivery](skills/prepare-a-delivery/SKILL.md) | Package final deliverable files for a recipient by checking the selected set, verifying actual exported artifacts, and writing one clear recipient-ready handoff |
| [resolve-conflicting-instructions](skills/resolve-conflicting-instructions/SKILL.md) | Diagnose two directions that appear incompatible by proving whether an actual conflict exists, checking controlling authority, and surfacing the smallest missing decision |
| [share-a-safe-example](skills/share-a-safe-example/SKILL.md) | Sanitize an example or exported artifact for sharing outside its original scope, preserve the intended evidence, and inspect the actual shareable contents |
| [test-instructions-as-a-new-user](skills/test-instructions-as-a-new-user/SKILL.md) | Walk through an executable guide from stated prerequisites with no unstated assumptions, pinpoint the first failing step, and verify a fix |
| [trim-context-with-proof](skills/trim-context-with-proof/SKILL.md) | Condense long or repetitive handoffs into compact context and prove fidelity by replaying every decision, constraint, and open work item against the original |
| [turn-repeat-work-into-a-tool](skills/turn-repeat-work-into-a-tool/SKILL.md) | Graduate recurring work with clear examples and measured friction into a small tool by defining a stable interface, fallback, first baseline, and maintenance decision |
| [write-a-good-help-request](skills/write-a-good-help-request/SKILL.md) | Structure an asynchronous diagnostic help request around one clear question, expected vs |
| [write-a-testable-brief](skills/write-a-testable-brief/SKILL.md) | Turn a vague deliverable or ambiguous completion criteria into bounded scope, one concrete input/output example, and observable completion evidence |
| [write-a-useful-status-update](skills/write-a-useful-status-update/SKILL.md) | Summarize mixed activity for another reader by reporting what changed, verified evidence, unresolved issues, and needed actions |

## Tests

`npm test` checks every skill's frontmatter (name matches the folder, a real description, no em dashes) and runs the tests of skills that ship scripts, such as `measure-tool-roi`. CI runs them on Ubuntu and Windows.

`SOURCES.json` records where each skill came from: the exact commit for skills developed in a repository, or a SHA-256 of `SKILL.md` for staged copies.

## Related

The command-line tools several skills mention live in the companion kits: [maintainer-kit](https://github.com/flipcyde101/maintainer-kit), [ci-proof-kit](https://github.com/flipcyde101/ci-proof-kit), [agent-ops-kit](https://github.com/flipcyde101/agent-ops-kit) and [web-design-kit](https://github.com/flipcyde101/web-design-kit), plus [killdiff](https://github.com/flipcyde101/killdiff) for diff-only mutation testing.

## License

MIT
