import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { Lang } from '../support/content';

export class FrameworkPage extends BasePage {
  readonly t: BasePage['content']['framework'];

  constructor(page: Page, lang: Lang) {
    super(page, lang, '/framework/');
    this.t = this.content.framework;
  }

  get backLink(): Locator {
    return this.page.getByRole('link', { name: this.t.hero.back });
  }
  get architectureSection(): Locator {
    return this.page.getByRole('region', { name: this.t.architecture.heading });
  }
  get layers(): Locator {
    return this.page.getByRole('list', { name: this.t.architecture.layersLabel }).getByRole('listitem');
  }
  get qualityCta(): Locator {
    return this.page.getByRole('link', { name: this.t.results.ctaQuality });
  }
}
