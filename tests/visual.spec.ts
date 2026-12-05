import { test, expect, type Locator, type Page } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { FrameworkPage } from './pages/FrameworkPage';
import { languages, type Lang } from './support/content';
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

// Close-ups of the sections that carry illustrations and icon tiles (design v2).
// A small change inside a section is easier to see here than in a full page.
async function openHome(page: Page, lang: Lang): Promise<HomePage> {
  const p = new HomePage(page, lang);
  await p.goto();
  await p.fontsReady();
  return p;
}

async function openFramework(page: Page, lang: Lang): Promise<FrameworkPage> {
  const p = new FrameworkPage(page, lang);
  await p.goto();
  await p.fontsReady();
  return p;
}

const SECTIONS: { name: string; open: (page: Page, lang: Lang) => Promise<Locator> }[] = [
  { name: 'home-hero', open: async (page, lang) => (await openHome(page, lang)).section('top') },
  { name: 'home-range', open: async (page, lang) => (await openHome(page, lang)).rangeSection },
  { name: 'home-case-tc-001', open: async (page, lang) => (await openHome(page, lang)).testCase('tc-001') },
  { name: 'framework-architecture', open: async (page, lang) => (await openFramework(page, lang)).architectureSection },
];

for (const lang of languages) {
  for (const colorScheme of ['light', 'dark'] as const) {
    test.describe(`sections (${lang}, ${colorScheme})`, () => {
      test.use({ colorScheme, reducedMotion: 'reduce', viewport: { width: 1440, height: 900 } });

      for (const s of SECTIONS) {
        test(`${s.name} matches the approved screenshot`, async ({ page }) => {
          const section = await s.open(page, lang);
          await section.scrollIntoViewIfNeeded();
          await expect(section).toHaveScreenshot(`${s.name}-${lang}-${colorScheme}.png`, { animations: 'disabled' });
        });
      }
    });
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
