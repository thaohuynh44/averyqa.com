import { test, expect } from '@playwright/test';
import { languages } from './support/content';
import { PAGES } from './support/pages';

const VIEWPORTS = [
  { name: 'phone', width: 390, height: 844 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'desktop', width: 1440, height: 900 },
];

const MIN_TARGET = 44;

for (const { name, create } of PAGES) {
for (const vp of VIEWPORTS) {
  for (const lang of languages) {
    test.describe(`${name} at ${vp.width}px (${vp.name}, ${lang})`, () => {
      test.use({ viewport: { width: vp.width, height: vp.height }, reducedMotion: 'reduce' });

      test('has no horizontal scrolling', async ({ page }) => {
        const home = create(page, lang);
        await home.goto();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow).toBeLessThanOrEqual(0);
      });

      test(`every link and button is at least ${MIN_TARGET}px tall`, async ({ page }) => {
        const home = create(page, lang);
        await home.goto();
        const small = await page.evaluate((min) => {
          const out: string[] = [];
          for (const el of document.querySelectorAll<HTMLElement>('a, button')) {
            if (el.classList.contains('skip-link')) continue;
            const r = el.getBoundingClientRect();
            if (r.width === 0 && r.height === 0) continue; // hidden (inactive fit-check panels)
            if (r.height < min - 0.5) out.push(`${el.tagName.toLowerCase()} "${el.textContent?.trim().slice(0, 40)}" ${Math.round(r.height)}px`);
          }
          return out;
        }, MIN_TARGET);
        expect(small, small.join('\n')).toEqual([]);
      });

      test('the primary actions are visible without scrolling', async ({ page }) => {
        const home = create(page, lang);
        await home.goto();
        await expect(home.heading).toBeInViewport();
        await expect(home.themeToggle).toBeInViewport();
      });
    });
  }
}
}
