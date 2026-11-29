import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { advisory, loadInput, LIMITS } from '../scripts/roi-advisory.mjs';

const example = name => loadInput(new URL('../examples/' + name + '.json', import.meta.url));
const clone = value => JSON.parse(JSON.stringify(value));

test('documented full overlap with measured cost and usage is a human review candidate', () => {
  const out = advisory(example('candidate'));
  assert.equal(out.status, 'candidate_for_human_review');
  assert.equal(out.humanReviewCandidate, true);
  assert.equal(out.advisoryOnly, true);
  assert.equal(out.mutatesConfig, false);
  assert.deepEqual(out.observationWindow, { start: '2026-11-01', end: '2026-11-28', days: 28 });
  assert.deepEqual(out.recurringCost, { value: 12.5, unit: 'USD', per: 'month', basis: 'measured' });
  assert.deepEqual(out.observedUsage.cohortCoverage, { present: 9, total: 10, ratio: 0.9 });
  assert.deepEqual(out.comparableEntries, { comparable: 6, total: 6, excluded: 0 });
  assert.deepEqual(out.evidenceGaps, []);
});

test('partial replacement scope is not a candidate and names the uncovered scope', () => {
  const out = advisory(example('partial-overlap'));
  assert.equal(out.status, 'no_candidate');
  assert.equal(out.humanReviewCandidate, false);
  assert.deepEqual(out.overlap.uncoveredScopes, ['ci-triage']);
});

test('sparse telemetry and estimated cost are insufficient with gaps listed', () => {
  const out = advisory(example('sparse-telemetry'));
  assert.equal(out.status, 'insufficient');
  assert.equal(out.humanReviewCandidate, false);
  assert.equal(out.recurringCost, null);
  const text = out.evidenceGaps.join('\n');
  for (const part of ['window', 'recurringCost.value', 'recurringCost.basis', 'usage.cohort', 'entries', 'declared:']) {
    assert.ok(text.includes(part), part);
  }
});

test('undocumented overlap is not a candidate', () => {
  const input = clone(example('candidate'));
  input.overlap.documented = false;
  assert.equal(advisory(input).status, 'no_candidate');
});

test('measured zero cost has nothing to review', () => {
  const input = clone(example('candidate'));
  input.recurringCost.value = 0;
  const out = advisory(input);
  assert.equal(out.status, 'no_candidate');
  assert.equal(out.recurringCost.value, 0);
});

test('measured zero usage with full cohort coverage is accepted, not inferred', () => {
  const input = clone(example('candidate'));
  input.usage.observed = 0;
  input.usage.cohort = { present: 10, total: 10 };
  const out = advisory(input);
  assert.equal(out.status, 'candidate_for_human_review');
  assert.equal(out.observedUsage.observed, 0);
});

test('each required field missing yields insufficient and never zero', () => {
  for (const key of ['owningTool', 'candidateScopes', 'window', 'recurringCost', 'overlap', 'usage', 'entries']) {
    const input = clone(example('candidate'));
    delete input[key];
    const out = advisory(input);
    assert.equal(out.status, 'insufficient', key);
    assert.ok(out.evidenceGaps.some(item => item.startsWith(key)), key);
  }
});

test('wrong typed values are insufficient', () => {
  const cases = [
    input => { input.recurringCost.value = '12.5'; },
    input => { input.recurringCost.value = -1; },
    input => { input.recurringCost.per = 'fortnight'; },
    input => { input.usage.observed = 1.5; },
    input => { input.usage.cohort.present = 11; },
    input => { input.usage.cohort.total = 0; },
    input => { input.window.end = '2026-02-30'; },
    input => { input.window.end = '2026-10-01'; },
    input => { input.schemaVersion = 2; },
    input => { input.surprise = true; },
    input => { input.entries[1].id = 'E1'; },
    input => { input.entries[0].observedAt = 'yesterday'; },
    input => { input.owningTool = 'x'.repeat(200); }
  ];
  cases.forEach((mutate, i) => {
    const input = clone(example('candidate'));
    mutate(input);
    assert.equal(advisory(input).status, 'insufficient', 'case ' + i);
  });
});

test('non-finite numbers from overflowing JSON are rejected', () => {
  const input = JSON.parse(readFileSync(new URL('../examples/candidate.json', import.meta.url), 'utf8').replace('12.5', '1e999'));
  assert.equal(input.recurringCost.value, Infinity);
  assert.equal(advisory(input).status, 'insufficient');
});

test('entries outside the window or scope are excluded and can leave evidence short', () => {
  const input = clone(example('candidate'));
  input.entries[0].observedAt = '2026-10-01';
  input.entries[1].scope = 'other-scope';
  const out = advisory(input);
  assert.deepEqual(out.comparableEntries, { comparable: 4, total: 6, excluded: 2 });
  assert.equal(out.status, 'insufficient');
  assert.ok(LIMITS.minComparableEntries > 4);
});

test('non-object input and missing input are insufficient', () => {
  for (const value of [undefined, null, [], 'text', 3]) {
    assert.equal(advisory(value).status, 'insufficient');
  }
});

test('output carries no free text from input beyond bounded labels', () => {
  const out = JSON.stringify(advisory(example('candidate')));
  assert.ok(!out.includes('—'));
});
