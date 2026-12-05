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

  get rangeSection(): Locator {
    return this.page.getByRole('region', { name: this.home.range.heading });
  }
  testCase(id: string): Locator {
    const c = this.home.work.cases.find((x) => x.id === id);
    if (!c) throw new Error(`No test case ${id} in content`);
    return this.page.getByRole('article', { name: c.title });
  }

  /** Accessible names of every illustration on the page: the hero plus one per test case. */
  get illustrationLabels(): string[] {
    return [this.home.hero.illustrationLabel, ...this.home.work.cases.map((c) => c.sceneLabel)];
  }
  illustration(label: string): Locator {
    return this.page.getByRole('img', { name: label, exact: true });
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
