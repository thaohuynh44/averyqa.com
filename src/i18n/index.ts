import {
  languages,
  type Lang,
  type CommonContent,
  type HomeContent,
  type FrameworkContent,
  type QualityContent,
} from '../content/types';
import { common as enCommon } from '../content/en/common';
import { home as enHome } from '../content/en/home';
import { framework as enFramework } from '../content/en/framework';
import { quality as enQuality } from '../content/en/quality';
import { common as viCommon } from '../content/vi/common';
import { home as viHome } from '../content/vi/home';
import { framework as viFramework } from '../content/vi/framework';
import { quality as viQuality } from '../content/vi/quality';

export { languages, type Lang };
export const defaultLang: Lang = 'en';

const content = {
  en: { common: enCommon, home: enHome, framework: enFramework, quality: enQuality },
  vi: { common: viCommon, home: viHome, framework: viFramework, quality: viQuality },
} satisfies Record<
  Lang,
  { common: CommonContent; home: HomeContent; framework: FrameworkContent; quality: QualityContent }
>;

export function isLang(value: unknown): value is Lang {
  return typeof value === 'string' && (languages as readonly string[]).includes(value);
}

export function getContent(lang: Lang) {
  return content[lang];
}

/** Page path without the language prefix, e.g. "/" or "/framework/". */
export type PagePath = '/' | '/framework/' | '/quality/';

/** "/vi/framework/" for (vi, "/framework/"). */
export function localizedPath(lang: Lang, page: PagePath = '/'): string {
  return `/${lang}${page}`;
}

/** Strip the language prefix from a pathname: "/vi/framework/" → "/framework/". */
export function pageFromPathname(pathname: string): string {
  const stripped = pathname.replace(/^\/(en|vi)(?=\/|$)/, '');
  return stripped === '' ? '/' : stripped;
}
