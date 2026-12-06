// Turns the outputs of one CI run into src/data/results.json for the Live QA page.
//
//   node scripts/build-results.ts --playwright test-results/results.json \
//     --lighthouse ci-output/lighthouse --links ci-output/links.json \
//     --history ci-output/history.json --out src/data/results.json
//
// Every input is optional: a job that crashed leaves no file, and the run is then
// recorded as failed instead of the script giving up. The result is validated
// before it is written; invalid output exits with an error and writes nothing.
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { parseArgs } from 'node:util';
import { MAX_RUNS, validateResults } from '../src/data/validate.ts';
import type { QaResults, QaRun, QaSuite } from '../src/data/types';
import type { LighthouseKey, SuiteId } from '../src/content/types';

// ---- Input shapes (only the fields used here) ----

interface PwTest { status: 'expected' | 'unexpected' | 'flaky' | 'skipped' }
interface PwSpec { file: string; tests: PwTest[] }
interface PwSuite { file: string; specs?: PwSpec[]; suites?: PwSuite[] }
export interface PwReport {
  suites: PwSuite[];
  /** Errors outside any test, e.g. a spec file that failed to load. */
  errors?: unknown[];
  stats: { duration: number; expected: number; unexpected: number; flaky: number; skipped: number };
}

/** One entry of .lighthouseci/manifest.json; summary scores are 0–1. */
export interface LhManifestEntry {
  url: string;
  isRepresentativeRun: boolean;
  summary: Record<'performance' | 'accessibility' | 'best-practices' | 'seo', number>;
}

/** linkinator --format json */
export interface LinkReport { links: { url: string; state: 'OK' | 'BROKEN' | 'SKIPPED' }[] }

export interface RunInfo {
  id: number;
  branch: string;
  /** Outcome of the Lighthouse assertions: false when a page scored below its budget. */
  lighthousePassed: boolean;
}

export interface Inputs {
  playwright?: PwReport;
  lighthouse?: LhManifestEntry[];
  links?: LinkReport;
  history?: unknown;
  run: RunInfo;
}

// ---- Pure logic ----

/** Spec file → suite on the Live QA page. */
const SPEC_SUITES: Record<string, { id: SuiteId; tool: string }> = {
  'smoke.spec.ts': { id: 'smoke', tool: 'PLAYWRIGHT' },
  'a11y.spec.ts': { id: 'a11y', tool: 'AXE-CORE' },
  'visual.spec.ts': { id: 'visual', tool: 'PLAYWRIGHT' },
  'responsive.spec.ts': { id: 'responsive', tool: 'PLAYWRIGHT' },
  'interactions.spec.ts': { id: 'interactions', tool: 'PLAYWRIGHT' },
};

function* specsOf(suite: PwSuite): Generator<PwSpec> {
  yield* suite.specs ?? [];
  for (const child of suite.suites ?? []) yield* specsOf(child);
}

function playwrightSuites(report: PwReport): QaSuite[] {
  const counts = new Map<SuiteId, QaSuite>();
  for (const top of report.suites) {
    for (const spec of specsOf(top)) {
      const meta = SPEC_SUITES[spec.file.split('/').pop() ?? ''];
      if (!meta) continue;
      const s = counts.get(meta.id) ?? { id: meta.id, tool: meta.tool, passed: 0, total: 0 };
      for (const t of spec.tests) {
        if (t.status === 'skipped') continue;
        s.total += 1;
        if (t.status === 'expected' || t.status === 'flaky') s.passed += 1;
      }
      counts.set(meta.id, s);
    }
  }
  // Keep the page's order, whatever order the report lists files in.
  return Object.values(SPEC_SUITES).flatMap(({ id }) => counts.get(id) ?? []);
}

function linkSuite(report: LinkReport): QaSuite {
  const checked = report.links.filter((l) => l.state !== 'SKIPPED');
  return { id: 'links', tool: 'LINKINATOR', passed: checked.filter((l) => l.state === 'OK').length, total: checked.length };
}

/** Lowest score per category across all pages: the page shows the worst case, not an average. */
function lighthouseScores(entries: LhManifestEntry[]): Record<LighthouseKey, number> | undefined {
  const runs = entries.filter((e) => e.isRepresentativeRun);
  if (runs.length === 0) return undefined;
  const min = (k: keyof LhManifestEntry['summary']) => Math.round(Math.min(...runs.map((r) => r.summary[k])) * 100);
  return { performance: min('performance'), accessibility: min('accessibility'), bestPractices: min('best-practices'), seo: min('seo') };
}

export function buildResults({ playwright, lighthouse, links, history, run }: Inputs): QaResults {
  const previous = validateResults(history).length === 0 ? (history as QaResults) : undefined;
  const prevRuns = (previous?.sample === false ? previous.runs : []).filter((r) => r.id !== run.id);

  const suites = [...(playwright ? playwrightSuites(playwright) : []), ...(links ? [linkSuite(links)] : [])];
  const brokenLinks = links ? links.links.filter((l) => l.state === 'BROKEN').length : 0;

  const stats = playwright?.stats;
  const failedTests = stats ? stats.unexpected : 0;
  const flaky = stats ? stats.flaky : 0;
  // A run that never got going must not look green: no report, errors outside the
  // tests (a spec that failed to load aborts the whole run), or no test ran at all.
  const ranTests = stats ? stats.expected + stats.unexpected + stats.flaky : 0;
  const brokenRun = !playwright || (playwright.errors?.length ?? 0) > 0 || ranTests === 0;
  // Anything that would stop a release: failed tests, broken links, a missed Lighthouse budget,
  // or a broken test run.
  const blocking = failedTests + brokenLinks + (run.lighthousePassed ? 0 : 1) + (brokenRun ? 1 : 0);

  const current: QaRun = {
    id: run.id,
    status: blocking > 0 ? 'fail' : flaky > 0 ? 'retry' : 'pass',
    branch: run.branch,
    passed: stats ? stats.expected + stats.flaky : 0,
    failed: failedTests + brokenLinks,
    flaky,
    durationMs: stats ? Math.round(stats.duration) : 0,
    blocking,
  };

  const scores = (lighthouse && lighthouseScores(lighthouse)) ?? previous?.lighthouse
    ?? { performance: 0, accessibility: 0, bestPractices: 0, seo: 0 };

  return { sample: false, runs: [...prevRuns, current].slice(-MAX_RUNS), suites, lighthouse: scores };
}

// ---- CLI ----

function readJson<T>(path: string | undefined): T | undefined {
  if (!path || !existsSync(path)) return undefined;
  return JSON.parse(readFileSync(path, 'utf8')) as T;
}

function readLighthouse(dir: string | undefined): LhManifestEntry[] | undefined {
  if (!dir || !existsSync(dir)) return undefined;
  const manifest = readdirSync(dir).includes('manifest.json') ? join(dir, 'manifest.json') : undefined;
  return readJson<LhManifestEntry[]>(manifest);
}

function main(): void {
  const { values } = parseArgs({
    options: {
      playwright: { type: 'string' },
      lighthouse: { type: 'string' },
      links: { type: 'string' },
      history: { type: 'string' },
      out: { type: 'string', default: 'src/data/results.json' },
    },
  });

  const id = Number(process.env.GITHUB_RUN_NUMBER ?? 0);
  const branch = process.env.GITHUB_HEAD_REF || process.env.GITHUB_REF_NAME || 'local';
  const lighthousePassed = (process.env.LIGHTHOUSE_OUTCOME ?? 'success') === 'success';

  const results = buildResults({
    playwright: readJson<PwReport>(values.playwright),
    lighthouse: readLighthouse(values.lighthouse),
    links: readJson<LinkReport>(values.links),
    history: readJson<unknown>(values.history),
    run: { id, branch, lighthousePassed },
  });

  const problems = validateResults(results);
  if (problems.length > 0) {
    console.error(`results.json would be invalid, nothing written:\n  ${problems.join('\n  ')}`);
    process.exit(1);
  }
  writeFileSync(values.out, JSON.stringify(results, null, 2) + '\n');
  const latest = results.runs.at(-1);
  console.log(`Wrote ${values.out}: run #${latest?.id} ${latest?.status}, ${results.runs.length} runs in history.`);
}

if (import.meta.url === `file://${process.argv[1]}`) main();
