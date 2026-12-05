import { test, expect } from '@playwright/test';
import { HomePage, SECTION_IDS } from './pages/HomePage';
import { languages } from './support/content';

test.describe('Root redirect', () => {
  test.describe('English browser', () => {
    test.use({ locale: 'en-US' });
    test('sends visitors to /en/', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/en\/$/);
    });
  });

  test.describe('Vietnamese browser', () => {
    test.use({ locale: 'vi-VN' });
    test('sends visitors to /vi/', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/vi\/$/);
    });
  });

  test.describe('Other language', () => {
    test.use({ locale: 'fr-FR' });
    test('falls back to English', async ({ page }) => {
      await page.goto('/');
      await expect(page).toHaveURL(/\/en\/$/);
    });
  });
});

for (const lang of languages) {
  test.describe(`Home (${lang})`, () => {
    test('loads with the right language, title and headline', async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

      const home = new HomePage(page, lang);
      await home.goto();

      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page).toHaveTitle(home.home.meta.title);
      await expect(home.heading).toHaveText(home.home.hero.headline);
      await expect(page.locator(`link[rel="alternate"][hreflang="${lang === 'en' ? 'vi' : 'en'}"]`)).toHaveCount(1);
      expect(errors).toEqual([]);
    });

    test('shows every section', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      for (const id of SECTION_IDS) await expect(home.section(id)).toBeVisible();
    });

    test('menu links scroll to their sections', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      const links = [
        [home.common.nav.approach, 'approach'],
        [home.common.nav.work, 'work'],
        [home.common.nav.history, 'history'],
        [home.common.nav.downloadCv, 'contact'],
      ] as const;
      for (const [name, id] of links) {
        await home.navLink(name).click();
        await expect(page).toHaveURL(new RegExp(`#${id}$`));
        await expect(home.section(id)).toBeInViewport();
      }
    });

    test('every case link in the fit check points to a test case on the page', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      const ids = new Set(home.home.fit.roles.flatMap((r) => r.cases.map((c) => c.id)));
      for (const id of ids) await expect(page.locator(`article#${id}`)).toHaveCount(1);
    });
  });
}

test.describe('Language switch', () => {
  test('switches to Vietnamese, keeps the page, and is remembered', async ({ page }) => {
    const en = new HomePage(page, 'en');
    await en.goto();
    await expect(en.languageLink('en')).toHaveAttribute('aria-current', 'true');

    await en.languageLink('vi').click();
    await expect(page).toHaveURL(/\/vi\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
    const vi = new HomePage(page, 'vi');
    await expect(vi.languageLink('vi')).toHaveAttribute('aria-current', 'true');

    // Returning to "/" with an English browser still lands on the chosen language.
    await page.goto('/');
    await expect(page).toHaveURL(/\/vi\/$/);
  });
});

test.describe('Theme', () => {
  test.describe('light OS setting', () => {
    test.use({ colorScheme: 'light' });
    test('starts light, toggles to dark and remembers it after reload', async ({ page }) => {
      const home = new HomePage(page, 'en');
      await home.goto();
      expect(await home.theme()).toBe('light');
      await expect(home.themeToggle).toHaveAccessibleName(home.common.theme.toDark);

      await home.themeToggle.click();
      expect(await home.theme()).toBe('dark');
      await expect(home.themeToggle).toHaveAccessibleName(home.common.theme.toLight);

      await page.reload();
      expect(await home.theme()).toBe('dark');
    });
  });

  test.describe('dark OS setting', () => {
    test.use({ colorScheme: 'dark' });
    test('follows the OS on first visit', async ({ page }) => {
      const home = new HomePage(page, 'en');
      await home.goto();
      expect(await home.theme()).toBe('dark');
    });
  });

  test('applies a stored theme before the page body exists (no flash)', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('theme', 'dark');
      // Record the theme at the moment <body> is created, before first paint.
      new MutationObserver((_, obs) => {
        if (document.body) {
          (window as unknown as { themeAtBody?: string }).themeAtBody = document.documentElement.dataset.theme;
          obs.disconnect();
        }
      }).observe(document, { childList: true, subtree: true });
    });
    await page.goto('/en/');
    const themeAtBody = await page.evaluate(() => (window as unknown as { themeAtBody?: string }).themeAtBody);
    expect(themeAtBody).toBe('dark');
  });
});
