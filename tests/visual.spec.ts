import { test, expect } from '@playwright/test';
import { languages } from './support/content';
import { PAGES } from './support/pages';

// Baselines are per platform (Playwright adds -chromium-<os> to the file name).
// CI will use Linux baselines generated in Playwright's Docker image (phase 3).

for (const { name, create } of PAGES) {
  for (const lang of languages) {
    for (const colorScheme of ['light', 'dark'] as const) {
      test.describe(`${name} (${lang}, ${colorScheme})`, () => {
        test.use({ colorScheme, reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });

        test('matches the approved screenshot', async ({ page }) => {
          const p = create(page, lang);
          await p.goto();
          await p.fontsReady();
          await expect(page).toHaveScreenshot(`${name}-${lang}-${colorScheme}.png`, {
            fullPage: true,
            animations: 'disabled',
            // The footer year changes every January; keep it out of the comparison.
            mask: [page.locator('.site-footer span').first()],
          });
        });
      });
    }
  }
}

for (const { name, create } of PAGES) {
  test.describe(`${name} (en, light, phone)`, () => {
    test.use({ colorScheme: 'light', reducedMotion: 'reduce', viewport: { width: 390, height: 844 } });

    test('matches the approved phone screenshot', async ({ page }) => {
      const p = create(page, 'en');
      await p.goto();
      await p.fontsReady();
      await expect(page).toHaveScreenshot(`${name}-en-light-phone.png`, {
        fullPage: true,
        animations: 'disabled',
        mask: [page.locator('.site-footer span').first()],
      });
    });
  });
}
