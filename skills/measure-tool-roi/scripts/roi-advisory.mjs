#!/usr/bin/env node
// Optional, no-dependency helper for the measure-tool-roi skill (D20).
// Reads one explicit, finite JSON file and prints a synthetic advisory for Toolkit Status.
// It never reads logs, config or the network, and never writes or mutates anything.
// Usage: node roi-advisory.mjs <input.json>
import { lstatSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const LIMITS = Object.freeze({
  minWindowDays: 14,
  minComparableEntries: 5,
  minCohortCoverage: 0.8,
  maxInputBytes: 256 * 1024,
  maxEntries: 1000
});

const STATUS = Object.freeze({
  insufficient: 'insufficient',
  none: 'no_candidate',
  candidate: 'candidate_for_human_review'
});
const TOP_KEYS = ['schemaVersion', 'owningTool', 'candidateScopes', 'window', 'recurringCost', 'overlap', 'usage', 'entries', 'evidenceGaps'];
const PERIODS = ['day', 'week', 'month', 'year'];
const LABEL = /^[A-Za-z0-9][A-Za-z0-9 ._:/-]{0,79}$/;
const DAY = 86400000;

export function advisory(input) {
  const gaps = [];
  const gap = (path, why) => gaps.push(path + ': ' + why);
  const root = isObject(input) ? input : {};
  if (!isObject(input)) gap('input', 'must be a JSON object');
  for (const key of Object.keys(root)) if (!TOP_KEYS.includes(key)) gap(key, 'unknown field');
  if (root.schemaVersion !== 1) gap('schemaVersion', 'must be 1');

  const owningTool = label(root.owningTool, 'owningTool', gap);
  const scopes = labelList(root.candidateScopes, 'candidateScopes', gap);
  const window = readWindow(root.window, gap);
  const cost = readCost(root.recurringCost, gap);
  const overlap = readOverlap(root.overlap, scopes, gap);
  const usage = readUsage(root.usage, gap);
  const entries = readEntries(root.entries, scopes, window, gap);
  const declared = readDeclaredGaps(root.evidenceGaps, gap);

  if (window && window.days < LIMITS.minWindowDays) gap('window', 'needs at least ' + LIMITS.minWindowDays + ' days, got ' + window.days);
  if (usage && usage.coverage.ratio < LIMITS.minCohortCoverage) {
    gap('usage.cohort', 'coverage ' + usage.coverage.present + '/' + usage.coverage.total + ' is below ' + LIMITS.minCohortCoverage);
  }
  if (entries && entries.comparable < LIMITS.minComparableEntries) {
    gap('entries', 'needs at least ' + LIMITS.minComparableEntries + ' comparable entries in scope and window, got ' + entries.comparable);
  }
  for (const text of declared) gaps.push('declared: ' + text);

  const sufficient = gaps.length === 0;
  const reasons = [];
  let status = STATUS.insufficient;
  if (sufficient) {
    if (!overlap.documented) reasons.push('Overlap is not documented.');
    if (overlap.uncovered.length) reasons.push('Replacement scope does not cover: ' + overlap.uncovered.join(', ') + '.');
    if (!(cost.value > 0)) reasons.push('Measured recurring cost is zero, so there is nothing to review for savings.');
    status = reasons.length ? STATUS.none : STATUS.candidate;
    if (status === STATUS.candidate) {
      reasons.push('Documented overlap fully covers the candidate scope, with measured cost and usage.');
    }
  } else {
    reasons.push('Evidence is incomplete or sparse. Missing values were not treated as zero.');
  }

  return {
    schemaVersion: 1,
    kind: 'toolkit-status-roi-advisory',
    synthetic: true,
    advisoryOnly: true,
    mutatesConfig: false,
    status,
    humanReviewCandidate: status === STATUS.candidate,
    owningTool,
    observationWindow: window ? { start: window.start, end: window.end, days: window.days } : null,
    recurringCost: cost ? { value: cost.value, unit: cost.unit, per: cost.per, basis: 'measured' } : null,
    overlap: overlap && {
      documented: overlap.documented,
      overlappingTool: overlap.tool,
      sourceRef: overlap.sourceRef,
      candidateScopes: scopes,
      confirmedReplacementScopes: overlap.confirmed,
      uncoveredScopes: overlap.uncovered
    },
    observedUsage: usage && {
      observed: usage.observed,
      unit: usage.unit,
      basis: 'measured',
      cohortCoverage: usage.coverage
    },
    comparableEntries: entries && {
      comparable: entries.comparable,
      total: entries.total,
      excluded: entries.excluded
    },
    evidenceGaps: gaps,
    reasons,
    note: 'Advisory only. A human decides. Nothing was removed, disabled or changed.'
  };
}

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function label(value, path, gap) {
  if (typeof value !== 'string' || !LABEL.test(value)) {
    gap(path, 'required short label (letters, digits, space . _ : / -)');
    return null;
  }
  return value;
}

function labelList(value, path, gap) {
  if (!Array.isArray(value) || !value.length || value.length > 50) {
    gap(path, 'required non-empty list of labels');
    return null;
  }
  const out = value.map((item, i) => label(item, path + '[' + i + ']', gap));
  if (out.includes(null)) return null;
  if (new Set(out).size !== out.length) {
    gap(path, 'duplicate labels');
    return null;
  }
  return out;
}

function finite(value, path, gap, { integer = false } = {}) {
  if (typeof value !== 'number' || !Number.isFinite(value) || value < 0 || (integer && !Number.isInteger(value))) {
    gap(path, 'required finite ' + (integer ? 'whole ' : '') + 'number >= 0 (missing is not zero)');
    return null;
  }
  return value;
}

function parseDay(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split('-').map(Number);
  const time = Date.UTC(y, m - 1, d);
  const back = new Date(time).toISOString().slice(0, 10);
  return back === value ? time : null;
}

function readWindow(value, gap) {
  if (!isObject(value)) {
    gap('window', 'required object with start and end dates');
    return null;
  }
  const start = parseDay(value.start);
  const end = parseDay(value.end);
  if (start === null || end === null) {
    gap('window', 'start and end must be real YYYY-MM-DD dates');
    return null;
  }
  if (end < start) {
    gap('window', 'end is before start');
    return null;
  }
  return { start: value.start, end: value.end, startMs: start, endMs: end, days: (end - start) / DAY + 1 };
}

function readCost(value, gap) {
  if (!isObject(value)) {
    gap('recurringCost', 'required object');
    return null;
  }
  const number = finite(value.value, 'recurringCost.value', gap);
  const unit = label(value.unit, 'recurringCost.unit', gap);
  let ok = number !== null && unit !== null;
  if (!PERIODS.includes(value.per)) {
    gap('recurringCost.per', 'must be one of ' + PERIODS.join(', '));
    ok = false;
  }
  if (value.basis !== 'measured') {
    gap('recurringCost.basis', 'must be "measured" (planned or estimated cost does not count)');
    ok = false;
  }
  return ok ? { value: number, unit, per: value.per } : null;
}

function readOverlap(value, scopes, gap) {
  if (!isObject(value)) {
    gap('overlap', 'required object');
    return null;
  }
  if (typeof value.documented !== 'boolean') gap('overlap.documented', 'required true or false');
  const tool = label(value.overlappingTool, 'overlap.overlappingTool', gap);
  const sourceRef = label(value.sourceRef, 'overlap.sourceRef', gap);
  const confirmed = labelList(value.confirmedReplacementScopes, 'overlap.confirmedReplacementScopes', gap);
  if (typeof value.documented !== 'boolean' || !tool || !sourceRef || !confirmed || !scopes) return null;
  const uncovered = scopes.filter(scope => !confirmed.includes(scope));
  return { documented: value.documented, tool, sourceRef, confirmed, uncovered };
}

function readUsage(value, gap) {
  if (!isObject(value)) {
    gap('usage', 'required object');
    return null;
  }
  const observed = finite(value.observed, 'usage.observed', gap, { integer: true });
  const unit = label(value.unit, 'usage.unit', gap);
  let ok = observed !== null && unit !== null;
  if (value.basis !== 'measured') {
    gap('usage.basis', 'must be "measured"');
    ok = false;
  }
  const cohort = isObject(value.cohort) ? value.cohort : {};
  const present = finite(cohort.present, 'usage.cohort.present', gap, { integer: true });
  const total = finite(cohort.total, 'usage.cohort.total', gap, { integer: true });
  if (present === null || total === null) return null;
  if (total < 1 || present > total) {
    gap('usage.cohort', 'needs total >= 1 and present <= total');
    return null;
  }
  return ok ? { observed, unit, coverage: { present, total, ratio: round(present / total) } } : null;
}

function readEntries(value, scopes, window, gap) {
  if (!Array.isArray(value) || value.length > LIMITS.maxEntries) {
    gap('entries', 'required list of comparable entries (at most ' + LIMITS.maxEntries + ')');
    return null;
  }
  const ids = new Set();
  let comparable = 0;
  let excluded = 0;
  let bad = false;
  value.forEach((entry, i) => {
    const path = 'entries[' + i + ']';
    const id = isObject(entry) ? label(entry.id, path + '.id', gap) : (gap(path, 'must be an object'), null);
    const scope = isObject(entry) ? label(entry.scope, path + '.scope', gap) : null;
    const at = isObject(entry) ? parseDay(entry.observedAt) : null;
    if (isObject(entry) && at === null) gap(path + '.observedAt', 'required real YYYY-MM-DD date');
    if (id && ids.has(id)) gap(path + '.id', 'duplicate entry id');
    if (id) ids.add(id);
    if (!id || !scope || at === null) {
      bad = true;
      return;
    }
    const inScope = scopes ? scopes.includes(scope) : false;
    const inWindow = window ? at >= window.startMs && at <= window.endMs : false;
    if (inScope && inWindow) comparable += 1;
    else excluded += 1;
  });
  return bad ? null : { comparable, total: value.length, excluded };
}

function readDeclaredGaps(value, gap) {
  if (value === undefined) return [];
  if (!Array.isArray(value) || value.some(item => typeof item !== 'string' || !LABEL.test(item))) {
    gap('evidenceGaps', 'must be a list of short labels when present');
    return [];
  }
  return value;
}

function round(number) {
  return Math.round(number * 1000) / 1000;
}

export function loadInput(path) {
  const info = lstatSync(path);
  if (!info.isFile() || info.size > LIMITS.maxInputBytes) throw new Error('Input must be a regular file under ' + LIMITS.maxInputBytes + ' bytes.');
  return JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(readFileSync(path)));
}

function main() {
  const path = process.argv[2];
  if (!path || process.argv.length > 3) {
    console.error('Usage: node roi-advisory.mjs <input.json>');
    process.exitCode = 2;
    return;
  }
  let input;
  try {
    input = loadInput(path);
  } catch (error) {
    const result = advisory(undefined);
    result.evidenceGaps = ['input: could not be read as bounded UTF-8 JSON (' + (error.code || error.name) + ')'];
    console.log(JSON.stringify(result, null, 2));
    return;
  }
  console.log(JSON.stringify(advisory(input), null, 2));
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) main();
