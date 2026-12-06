// The Live QA page is fed by CI output. These checks cover the path from raw
// reports to results.json without a browser: the validator and the builder.
import { test, expect } from '@playwright/test';
import sample from '../src/data/results.sample.json' with { type: 'json' };
import { validateResults, MAX_RUNS } from '../src/data/validate';
import { buildResults, type PwReport, type LhManifestEntry, type LinkReport, type RunInfo } from '../scripts/build-results';
import type { QaResults } from '../src/data/types';

function report(stats: Partial<PwReport['stats']> = {}): PwReport {
  const t = (status: 'expected' | 'unexpected' | 'flaky' | 'skipped') => ({ status });
  return {
    suites: [
      { file: 'smoke.spec.ts', specs: [{ file: 'smoke.spec.ts', tests: [t('expected'), t('flaky')] }] },
      {
        file: 'a11y.spec.ts',
        specs: [],
        suites: [{ file: 'a11y.spec.ts', specs: [{ file: 'a11y.spec.ts', tests: [t('expected'), t('unexpected'), t('skipped')] }] }],
      },
    ],
    stats: { duration: 61_234.5, expected: 2, unexpected: 0, flaky: 0, skipped: 1, ...stats },
  };
}

const lighthouse: LhManifestEntry[] = [
  { url: 'http://localhost/en/', isRepresentativeRun: true, summary: { performance: 0.97, accessibility: 1, 'best-practices': 1, seo: 1 } },
  { url: 'http://localhost/vi/', isRepresentativeRun: true, summary: { performance: 0.93, accessibility: 1, 'best-practices': 0.96, seo: 1 } },
  { url: 'http://localhost/vi/', isRepresentativeRun: false, summary: { performance: 0.5, accessibility: 0.5, 'best-practices': 0.5, seo: 0.5 } },
];

const links: LinkReport = {
  links: [
    { url: '/en/', state: 'OK' },
    { url: '/vi/', state: 'OK' },
    { url: 'https://www.linkedin.com/in/x/', state: 'SKIPPED' },
  ],
};

const run: RunInfo = { id: 200, branch: 'main', lighthousePassed: true };

test.describe('results data', () => {
  test('the sample data is valid', () => {
    expect(validateResults(sample)).toEqual([]);
  });

  test('the validator names each problem in broken data', () => {
    type Loose = { runs: { status: string }[]; suites: { passed: number; total: number }[]; lighthouse: { seo: number } };
    const broken = structuredClone(sample) as unknown as Loose;
    const [firstRun] = broken.runs;
    const [firstSuite] = broken.suites;
    if (!firstRun || !firstSuite) throw new Error('sample has no runs or suites');
    firstRun.status = 'green';
    firstSuite.passed = firstSuite.total + 1;
    broken.lighthouse.seo = 101;
    const problems = validateResults(broken);
    expect(problems).toHaveLength(3);
    expect(problems.join('\n')).toMatch(/runs\[0\]\.status/);
    expect(problems.join('\n')).toMatch(/suites\[0\]/);
    expect(problems.join('\n')).toMatch(/lighthouse\.seo/);

    expect(validateResults(null)).not.toEqual([]);
    expect(validateResults({ ...sample, runs: [] })).not.toEqual([]);
  });

  test('a green run is recorded as passed, with suites and worst-case Lighthouse scores', () => {
    const r = buildResults({ playwright: report({ unexpected: 0 }), lighthouse, links, run });
    expect(validateResults(r)).toEqual([]);
    expect(r.sample).toBe(false);
    expect(r.runs).toEqual([{ id: 200, status: 'pass', branch: 'main', passed: 2, failed: 0, flaky: 0, durationMs: 61_235, blocking: 0 }]);
    // Flaky counts as passed; skipped tests are left out of the total.
    expect(r.suites).toEqual([
      { id: 'smoke', tool: 'PLAYWRIGHT', passed: 2, total: 2 },
      { id: 'a11y', tool: 'AXE-CORE', passed: 1, total: 2 },
      { id: 'links', tool: 'LINKINATOR', passed: 2, total: 2 },
    ]);
    // Lowest representative score per category, as a whole number.
    expect(r.lighthouse).toEqual({ performance: 93, accessibility: 100, bestPractices: 96, seo: 100 });
  });

  test('flaky tests make a retry; failures, broken links and missed budgets make a fail', () => {
    expect(buildResults({ playwright: report({ flaky: 1 }), run }).runs[0]?.status).toBe('retry');

    const failed = buildResults({ playwright: report({ unexpected: 2 }), run }).runs[0];
    expect(failed).toMatchObject({ status: 'fail', failed: 2, blocking: 2 });

    const broken = buildResults({ playwright: report(), links: { links: [{ url: '/x/', state: 'BROKEN' }] }, run }).runs[0];
    expect(broken).toMatchObject({ status: 'fail', failed: 1, blocking: 1 });

    const slow = buildResults({ playwright: report(), run: { ...run, lighthousePassed: false } }).runs[0];
    expect(slow).toMatchObject({ status: 'fail', blocking: 1 });
  });

  test('a run whose tests left no report, crashed or ran nothing is recorded as failed', () => {
    const none = buildResults({ run });
    expect(validateResults(none)).toEqual([]);
    expect(none.runs[0]).toMatchObject({ status: 'fail', passed: 0, blocking: 1 });

    // A spec file that fails to load aborts the run: zero tests, one top-level error.
    const aborted: PwReport = { suites: [], errors: [{ message: 'TypeError: …' }], stats: { duration: 2049, expected: 0, unexpected: 0, flaky: 0, skipped: 0 } };
    expect(buildResults({ playwright: aborted, run }).runs[0]).toMatchObject({ status: 'fail', blocking: 1 });

    const empty: PwReport = { suites: [], stats: { duration: 10, expected: 0, unexpected: 0, flaky: 0, skipped: 0 } };
    expect(buildResults({ playwright: empty, run }).runs[0]?.status).toBe('fail');
  });

  test('history keeps the last runs, replaces a re-run and ignores sample data', () => {
    const one = (id: number) => ({ ...(sample.runs[0] as QaResults['runs'][number]), id });
    const history: QaResults = { ...(sample as QaResults), sample: false, runs: Array.from({ length: MAX_RUNS }, (_, i) => one(i + 180)) };

    const next = buildResults({ playwright: report(), history, run });
    expect(next.runs).toHaveLength(MAX_RUNS);
    expect(next.runs[0]?.id).toBe(181); // run 180 dropped to make room
    expect(next.runs.at(-1)?.id).toBe(200);

    const rerun = buildResults({ playwright: report({ flaky: 1 }), history: next, run }).runs;
    expect(rerun.filter((r) => r.id === 200)).toHaveLength(1);
    expect(rerun.at(-1)?.status).toBe('retry');

    // The sample's made-up runs must never leak into real history.
    expect(buildResults({ playwright: report(), history: sample, run }).runs).toHaveLength(1);
    // Previous Lighthouse scores carry over when this run has none.
    expect(buildResults({ playwright: report(), history, run }).lighthouse).toEqual(history.lighthouse);
  });
});
