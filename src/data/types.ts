// Shape of the CI results that feed the Live QA page.
// Phase 3: CI writes src/data/results.json in this shape; until then results.sample.json is used.
import type { LighthouseKey, RunStatus, SuiteId } from '../content/types';

export interface QaRun {
  /** CI run number. */
  id: number;
  status: RunStatus;
  branch: string;
  passed: number;
  failed: number;
  flaky: number;
  durationMs: number;
  blocking: number;
}

export interface QaSuite {
  id: SuiteId;
  tool: string;
  passed: number;
  total: number;
}

export interface QaResults {
  /** true while the page shows sample data instead of real CI output. */
  sample: boolean;
  /** Oldest first, at most 20. The last one is the latest run. */
  runs: QaRun[];
  /** Suites of the latest run. */
  suites: QaSuite[];
  /** Lighthouse mobile scores of the latest run, 0–100. */
  lighthouse: Record<LighthouseKey, number>;
}
