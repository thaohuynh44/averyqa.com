import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import { languages } from './support/content';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

for (const lang of languages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(`Home (${lang}, ${colorScheme})`, () => {
      test.use({ colorScheme, reducedMotion: 'reduce' });

      test('has no WCAG 2.2 AA violations', async ({ page }) => {
        await page.goto(`/${lang}/`);
        const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();
        const summary = results.violations.map((v) => `${v.id} (${v.nodes.length}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(' ')).slice(0, 5).join('\n  ')}`);
        expect(summary, summary.join('\n')).toEqual([]);
      });
    });
  }
}
