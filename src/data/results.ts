import type { QaResults } from './types';
import sample from './results.sample.json';

// Phase 3: CI writes results.json next to this file; the build then prefers it over the sample.
const found = import.meta.glob<{ default: QaResults }>('./results.json', { eager: true });
const real = found['./results.json']?.default;

export const results: QaResults = real ?? (sample as QaResults);

export function formatDuration(ms: number): string {
  const total = Math.round(ms / 1000);
  const m = Math.floor(total / 60);
  const s = total % 60;
  return m > 0 ? `${m}m ${s}s` : `${s}s`;
}
