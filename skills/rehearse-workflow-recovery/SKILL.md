---
name: rehearse-workflow-recovery
description: "Use when an n8n or other owned workflow changes a retry, claim, dedupe or side effect and duplicate delivery, transient failure and restart need rehearsal on synthetic events. Skip for live workflow runs or ordinary node edits."
---

# Rehearse Workflow Recovery

Prove a changed workflow stays safe under duplicate, failing and restarted delivery, using synthetic events only.

## Minimum evidence
- Workflow version or exported graph hash, and the changed node or setting.
- Declared side effect and its idempotency key or claim rule.
- Retry bound (count, backoff) and the intended terminal states.
- Synthetic event set with stubbed adapters; no live credentials or targets.

## Scenarios
1. Same event delivered twice: expect exactly one effect.
2. Transient failure then success: retries stay within the bound.
3. Permanent failure: reaches the exact terminal state after the bound, no extra attempts.
4. Restart mid-run: claim is resumed or released, no second effect.

## Verdicts
- `recovers`: all four required scenarios were observed and meet expectations.
- `duplicate-effect`: more than one effect for one event.
- `unbounded-retry`: attempts exceed the bound.
- `wrong-terminal`: ends in a different state than declared.
- `scoped-pass`: the requested subset meets expectations. List unrun scenarios before drawing any full recovery conclusion.
- `unobserved`: a required observation for the requested scenario is missing. Keep it unknown.

## Tools and fallback
Check the registry for ReplayBound, workflow-claim-oracle, workflow-stub-fixtures and workflow-graph-diff. If unavailable, hand-write a small event log and compare to the reference model, stating no tool ran.

## Boundaries
Do not trigger live webhooks, send real messages, or touch production data. Never fabricate observations.

## Output
Per-scenario expected vs observed effect count, attempts and terminal state, the first divergence, and a verdict. Record live setup steps avoided only if counted.
