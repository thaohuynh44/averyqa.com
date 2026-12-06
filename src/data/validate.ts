// Runtime check for CI results. Used twice: by the CI script before it writes
// results.json, and by the site before it trusts the file at build time.
// No schema library: the shape is small and this keeps the bundle and deps lean.
import type { QaResults } from './types';

const STATUSES = ['pass', 'retry', 'fail'] as const;
const SUITES = ['smoke', 'a11y', 'visual', 'responsive', 'interactions', 'links'] as const;
const LIGHTHOUSE = ['performance', 'accessibility', 'bestPractices', 'seo'] as const;
export const MAX_RUNS = 20;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === 'object' && v !== null && !Array.isArray(v);
const isCount = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0;

/** Returns a list of problems; an empty list means the data is valid. */
export function validateResults(data: unknown): string[] {
  const errors: string[] = [];
  if (!isObj(data)) return ['results must be an object'];

  if (typeof data.sample !== 'boolean') errors.push('sample must be true or false');

  if (!Array.isArray(data.runs) || data.runs.length === 0 || data.runs.length > MAX_RUNS) {
    errors.push(`runs must be a list of 1–${MAX_RUNS} runs`);
  } else {
    data.runs.forEach((r: unknown, i) => {
      const at = `runs[${i}]`;
      if (!isObj(r)) return errors.push(`${at} must be an object`);
      if (!isCount(r.id)) errors.push(`${at}.id must be a whole number`);
      if (!STATUSES.includes(r.status as never)) errors.push(`${at}.status must be one of ${STATUSES.join(', ')}`);
      if (typeof r.branch !== 'string' || r.branch === '') errors.push(`${at}.branch must be a name`);
      for (const k of ['passed', 'failed', 'flaky', 'durationMs', 'blocking'] as const) {
        if (!isCount(r[k])) errors.push(`${at}.${k} must be a whole number ≥ 0`);
      }
    });
  }

  if (!Array.isArray(data.suites)) {
    errors.push('suites must be a list');
  } else {
    const seen = new Set<unknown>();
    data.suites.forEach((s: unknown, i) => {
      const at = `suites[${i}]`;
      if (!isObj(s)) return errors.push(`${at} must be an object`);
      if (!SUITES.includes(s.id as never)) errors.push(`${at}.id must be one of ${SUITES.join(', ')}`);
      if (seen.has(s.id)) errors.push(`${at}.id ${String(s.id)} appears twice`);
      seen.add(s.id);
      if (typeof s.tool !== 'string' || s.tool === '') errors.push(`${at}.tool must be a name`);
      if (!isCount(s.passed) || !isCount(s.total) || s.passed > s.total) {
        errors.push(`${at} needs whole numbers with passed ≤ total`);
      }
    });
  }

  if (!isObj(data.lighthouse)) {
    errors.push('lighthouse must be an object');
  } else {
    for (const k of LIGHTHOUSE) {
      const v = data.lighthouse[k];
      if (!isCount(v) || v > 100) errors.push(`lighthouse.${k} must be a whole number 0–100`);
    }
  }

  return errors;
}

export function isQaResults(data: unknown): data is QaResults {
  return validateResults(data).length === 0;
}
