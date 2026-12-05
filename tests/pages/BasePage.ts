import type { Locator, Page } from '@playwright/test';
import { getContent, type Lang } from '../support/content';

export type PagePath = '/' | '/framework/' | '/quality/';
type Content = ReturnType<typeof getContent>;

/** Header, footer and switches shared by every page. */
export class BasePage {
  readonly content: Content;
  readonly common: Content['common'];

  constructor(readonly page: Page, readonly lang: Lang, readonly path: PagePath) {
    this.content = getContent(lang);
    this.common = this.content.common;
  }

  get url(): string {
    return `/${this.lang}${this.path}`;
  }

  async goto() {
    await this.page.goto(this.url);
  }

  get mainNav(): Locator {
    return this.page.getByRole('navigation', { name: this.common.nav.label });
  }

  navLink(name: string): Locator {
    return this.mainNav.getByRole('link', { name, exact: true });
  }

  get heading(): Locator {
    return this.page.getByRole('heading', { level: 1 });
  }

  languageLink(lang: Lang): Locator {
    return this.page
      .getByRole('group', { name: this.common.language.label })
      .getByRole('link', { name: this.common.language[lang], exact: true });
  }

  get themeToggle(): Locator {
    const { toDark, toLight } = this.common.theme;
    return this.page.getByRole('button', { name: new RegExp(`^(${toDark}|${toLight})$`) });
  }

  theme(): Promise<string | undefined> {
    return this.page.evaluate(() => document.documentElement.dataset.theme);
  }

  /** Wait until web fonts are loaded so layout and screenshots are stable. */
  async fontsReady() {
    await this.page.evaluate(() => document.fonts.ready.then(() => undefined));
  }
}
