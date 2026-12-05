import type { Locator, Page } from '@playwright/test';
import { getContent, type Lang } from '../support/content';

export const SECTION_IDS = ['top', 'fit', 'approach', 'work', 'toolkit', 'history', 'contact'] as const;

export class HomePage {
  readonly common: ReturnType<typeof getContent>['common'];
  readonly home: ReturnType<typeof getContent>['home'];

  constructor(readonly page: Page, readonly lang: Lang) {
    ({ common: this.common, home: this.home } = getContent(lang));
  }

  async goto() {
    await this.page.goto(`/${this.lang}/`);
  }

  get mainNav(): Locator {
    return this.page.getByRole('navigation', { name: this.common.nav.label });
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  languageLink(lang: Lang): Locator {
    return this.page.getByRole('group', { name: this.common.language.label }).getByRole('link', { name: this.common.language[lang], exact: true });
  }

  get themeToggle(): Locator {
    return this.page.getByRole('button', { name: new RegExp(`^(${this.common.theme.toDark}|${this.common.theme.toLight})$`) });
  }

  navLink(name: string): Locator {
    return this.mainNav.getByRole('link', { name, exact: true });
  }

  section(id: (typeof SECTION_IDS)[number]): Locator {
    return this.page.locator(`#${id}`);
  }

  theme(): Promise<string | undefined> {
    return this.page.evaluate(() => document.documentElement.dataset.theme);
  }
}
