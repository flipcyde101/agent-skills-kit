---
name: review-browser-evidence
description: "Use when a UI bug or fix depends on focus, hit or paint order, viewport, accessibility state or event timing and a screenshot, DOM dump or trace is offered as proof. Skip for plain visual polish or generic page testing."
---

# Review Browser Evidence

Decide whether browser evidence actually supports the stated assertion before anyone acts on it.

## Minimum evidence
- The assertion in one sentence (for example "button B receives the click", "focus returns to the trigger").
- Browser name and version, viewport, zoom, and the page revision.
- At least one observation that can contradict a screenshot: DOM geometry, computed style, hit-test result, accessibility tree node, or a trace step.
- A control: a known-good state or the same check on the base revision.

## Tools and fallback
Check the shared registry (personal-dev-toolkit) for BoxCheck (geometry, overlap, CSS) and TraceGuide (Playwright trace walkthrough). Use them only on an authorized local or development page and verify exported output is redacted. If a tool is unavailable or unverified, record a manual DOM or trace observation and say the tool was not used.

## Decisions
- `supported`: observation, browser version and control agree with the assertion.
- `contradicted`: a geometry, hit-test or trace observation disagrees with the claim, even if the screenshot looks plausible.
- `inconclusive`: missing browser version, control, or only a screenshot for an order, focus or timing claim.

A screenshot alone never proves paint order, hit order, focus or timing.

## Output
One before/after and control block: assertion, browser and version, observation, verdict, unknowns. Keep unknowns as `missing`.

## Measurements
Record repeat UI inspections, tool calls, and elapsed time only when observed. Planned savings are not measurements.

## Boundaries
Do not probe third-party sites, bypass authentication, or run attack or exploit steps. Use only pages you own or are authorized to test.
