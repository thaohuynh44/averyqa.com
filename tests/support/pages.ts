import type { Page } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { FrameworkPage } from '../pages/FrameworkPage';
import { QualityPage } from '../pages/QualityPage';
import type { Lang } from './content';

/** Every page of the site, for suites that check all of them. */
export const PAGES = [
  { name: 'home', create: (page: Page, lang: Lang) => new HomePage(page, lang) },
  { name: 'framework', create: (page: Page, lang: Lang) => new FrameworkPage(page, lang) },
  { name: 'quality', create: (page: Page, lang: Lang) => new QualityPage(page, lang) },
] as const;

export function titleOf(p: HomePage | FrameworkPage | QualityPage): string {
  if (p instanceof HomePage) return p.home.meta.title;
  if (p instanceof FrameworkPage) return p.t.meta.title;
  return p.t.meta.title;
}

export function headlineOf(p: HomePage | FrameworkPage | QualityPage): string {
  if (p instanceof HomePage) return p.home.hero.headline;
  if (p instanceof FrameworkPage) return p.t.hero.heading;
  return p.t.hero.heading;
}
