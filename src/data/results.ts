import type { QaResults } from './types';
import { validateResults } from './validate';
import sample from './results.sample.json';

// CI writes results.json next to this file before the build (see scripts/build-results.ts).
// The site uses it only if it passes validation; otherwise it falls back to the sample,
// so a broken file can never break the Live QA page.
const found = import.meta.glob<{ default: unknown }>('./results.json', { eager: true });
const real = found['./results.json']?.default;

function pick(): QaResults {
  if (real === undefined) return sample as QaResults;
  const problems = validateResults(real);
  if (problems.length === 0) return real as QaResults;
  console.warn(`[results] results.json is invalid, using sample data:\n  ${problems.join('\n  ')}`);
  return sample as QaResults;
}

export const results: QaResults = pick();

export function formatDuration(ms: number): string {
  const total = Math.round(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}
