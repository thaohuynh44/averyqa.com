import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { Lang } from '../support/content';

export class QualityPage extends BasePage {
  readonly t: BasePage['content']['quality'];

  constructor(page: Page, lang: Lang) {
    super(page, lang, '/quality/');
    this.t = this.content.quality;
  }

  get latestRun(): Locator {
    return this.page.getByRole('region', { name: this.t.latest.label });
  }
  get runPicker(): Locator {
    return this.page.getByRole('group', { name: this.t.history.groupLabel });
  }
  runButton(id: number): Locator {
    return this.runPicker.getByRole('button', { name: new RegExp(`^${escapeRe(this.t.history.runLabelPrefix)}${id},`) });
  }
  get runButtons(): Locator {
    return this.runPicker.getByRole('button');
  }
  get showing(): Locator {
    return this.page.locator('.showing');
  }
  get suites(): Locator {
    return this.page.getByRole('region', { name: this.t.suites.heading }).getByRole('listitem');
  }
}

function escapeRe(s: string) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
