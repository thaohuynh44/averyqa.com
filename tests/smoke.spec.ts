import { test, expect } from '@playwright/test';
import { HomePage, SECTION_IDS } from './pages/HomePage';
import { FrameworkPage } from './pages/FrameworkPage';
import { QualityPage } from './pages/QualityPage';
import { languages } from './support/content';
import { PAGES, headlineOf, titleOf } from './support/pages';
import { site } from '../src/content/site';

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
  for (const { name, create } of PAGES) {
    test(`${name} (${lang}) loads with the right language, title and headline`, async ({ page }) => {
      const errors: string[] = [];
      page.on('pageerror', (e) => errors.push(e.message));
      page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

      const p = create(page, lang);
      const response = await page.goto(p.url);
      expect(response?.status()).toBe(200);

      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page).toHaveTitle(titleOf(p));
      await expect(p.heading).toHaveText(headlineOf(p));
      await expect(page.locator(`link[rel="alternate"][hreflang="${lang === 'en' ? 'vi' : 'en'}"]`)).toHaveCount(1);
      expect(errors).toEqual([]);
    });
  }

  test.describe(`Home (${lang})`, () => {

    test('shows every section', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      for (const id of SECTION_IDS) await expect(home.section(id)).toBeVisible();
    });

    test('every illustration is an image with a name in this language', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      const labels = home.illustrationLabels;
      expect(labels).toHaveLength(6);
      for (const label of labels) {
        expect(label.trim()).not.toBe('');
        const img = home.illustration(label);
        await expect(img).toHaveCount(1);
        await img.scrollIntoViewIfNeeded();
        await expect(img).toBeVisible();
        // A broken file still has a role and a name; make sure the picture really loaded.
        const loaded = await img.evaluate((el) =>
          el instanceof HTMLImageElement ? el.complete && el.naturalWidth > 0 : el.getBoundingClientRect().width > 0,
        );
        expect(loaded, label).toBe(true);
      }
      // Icon tiles are decoration and stay hidden from assistive technology.
      await expect(home.rangeSection.getByRole('img')).toHaveCount(0);
    });

    test('both CV buttons, in the menu and in Contact, download the PDF', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      const buttons = [
        home.navLink(home.common.nav.downloadCv),
        home.section('contact').getByRole('link', { name: home.home.contact.cv }),
      ];
      for (const cv of buttons) {
        await expect(cv).toHaveAttribute('href', site.links.cv);
        await expect(cv).toHaveAttribute('download', '');
        const download = page.waitForEvent('download');
        await cv.click();
        expect((await download).suggestedFilename()).toBe(site.links.cv.split('/').pop());
      }

      // The file behind the link is a real PDF, not a 404 page.
      const response = await page.request.get(site.links.cv);
      expect(response.status()).toBe(200);
      expect(response.headers()['content-type']).toContain('application/pdf');
      expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });

    test('contact section links to the email address, LinkedIn and GitHub', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      const contact = home.section('contact');
      await expect(contact.getByRole('link', { name: site.links.email, exact: true }))
        .toHaveAttribute('href', `mailto:${site.links.email}`);
      await expect(contact.getByRole('link', { name: home.home.contact.linkedin }))
        .toHaveAttribute('href', site.links.linkedin);
      await expect(contact.getByRole('link', { name: home.home.contact.github }))
        .toHaveAttribute('href', site.links.github);
    });

    test('menu links scroll to their sections', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      const links = [
        [home.common.nav.approach, 'approach'],
        [home.common.nav.work, 'work'],
        [home.common.nav.history, 'history'],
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

for (const lang of languages) {
  test.describe(`Page links (${lang})`, () => {
    test('Home menu opens the Framework and Live QA pages', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      await home.navLink(home.common.nav.framework).click();
      await expect(page).toHaveURL(new RegExp(`/${lang}/framework/$`));
      const fw = new FrameworkPage(page, lang);
      await expect(fw.navLink(fw.common.nav.framework)).toHaveAttribute('aria-current', 'page');

      await fw.navLink(fw.common.nav.liveQa).click();
      await expect(page).toHaveURL(new RegExp(`/${lang}/quality/$`));
      const q = new QualityPage(page, lang);
      await expect(q.navLink(q.common.nav.liveQa)).toHaveAttribute('aria-current', 'page');
    });

    test('the deep-dive link on TC-001 opens the Framework page', async ({ page }) => {
      const home = new HomePage(page, lang);
      await home.goto();
      await page.locator('#tc-001').getByRole('link', { name: home.home.work.deepDive }).click();
      await expect(page).toHaveURL(new RegExp(`/${lang}/framework/$`));
    });

    test('Framework links back to the test cases and on to Live QA', async ({ page }) => {
      const fw = new FrameworkPage(page, lang);
      await fw.goto();
      await fw.backLink.click();
      await expect(page).toHaveURL(new RegExp(`/${lang}/#work$`));
      await fw.goto();
      await fw.qualityCta.click();
      await expect(page).toHaveURL(new RegExp(`/${lang}/quality/$`));
    });
  });
}

test('language switch on a sub-page stays on that page', async ({ page }) => {
  const fw = new FrameworkPage(page, 'en');
  await fw.goto();
  await fw.languageLink('vi').click();
  await expect(page).toHaveURL(/\/vi\/framework\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'vi');
});
