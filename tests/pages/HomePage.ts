import type { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { Lang } from '../support/content';

export const SECTION_IDS = ['top', 'fit', 'approach', 'work', 'toolkit', 'history', 'contact'] as const;

export class HomePage extends BasePage {
  readonly home: BasePage['content']['home'];

  constructor(page: Page, lang: Lang) {
    super(page, lang, '/');
    this.home = this.content.home;
  }

  section(id: (typeof SECTION_IDS)[number]): Locator {
    return this.page.locator(`#${id}`);
  }

  // Spec terminal
  get terminal(): Locator {
    return this.page.getByRole('group', { name: this.home.terminal.label });
  }
  get terminalLines(): Locator {
    return this.terminal.getByRole('listitem');
  }
  get rerun(): Locator {
    return this.page.getByRole('button', { name: this.home.terminal.rerun });
  }
  get passingCount(): Locator {
    return this.page.locator('[data-passing]');
  }

  // Fit check
  roleButton(label: string): Locator {
    return this.page.getByRole('group', { name: this.home.fit.groupLabel }).getByRole('button', { name: label, exact: true });
  }
  get visibleRolePanel(): Locator {
    return this.page.locator('#fit [data-panel]:visible');
  }
}
