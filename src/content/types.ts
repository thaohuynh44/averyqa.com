// Shape of every content file. en/ and vi/ must both satisfy these types,
// so a string missing in one language is a type error.

export const languages = ['en', 'vi'] as const;
export type Lang = (typeof languages)[number];

export interface CommonContent {
  skipToContent: string;
  nav: {
    label: string;
    home: string;
    approach: string;
    work: string;
    framework: string;
    liveQa: string;
    history: string;
    downloadCv: string;
  };
  language: { label: string; en: string; vi: string; enName: string; viName: string };
  theme: { toDark: string; toLight: string };
  footer: { copyright: string; tagline: string };
}

export interface SpecLine {
  label: string;
  tag: string;
}

export interface CaseLink {
  /** Anchor id of the test case on the Home page, e.g. "tc-001". */
  id: string;
  label: string;
}

export interface Role {
  id: string;
  label: string;
  pitch: string;
  skills: string[];
  points: string[];
  cases: CaseLink[];
}

export interface TestCase {
  id: string;
  meta: string;
  title: string;
  tags: string[];
  given: string;
  when: string;
  then: string;
  /** Show the "Read the framework deep-dive" link under THEN. */
  deepDive: boolean;
}

export interface HomeContent {
  meta: { title: string; description: string };
  hero: { status: string; headline: string; intro: string; ctaWork: string; ctaContact: string };
  terminal: {
    label: string;
    filename: string;
    command: string;
    describe: string;
    rerun: string;
    running: string;
    passingSuffix: string;
    failing: string;
    flaky: string;
    lines: SpecLine[];
  };
  glance: { label: string; items: { term: string; value: string }[] };
  range: {
    heading: string;
    axis: string;
    tiers: { name: string; companies: string; text: string }[];
  };
  domains: { label: string; items: string[] };
  fit: {
    eyebrow: string;
    heading: string;
    groupLabel: string;
    match: string;
    evidence: string;
    roles: Role[];
  };
  approach: {
    eyebrow: string;
    heading: string;
    intro: string;
    phases: { label: string; name: string; text: string }[];
    pyramid: {
      label: string;
      exploratory: string;
      ui: string;
      api: string;
      unit: string;
      performance: string;
      caption: string;
    };
  };
  work: {
    eyebrow: string;
    heading: string;
    summary: string;
    passed: string;
    given: string;
    when: string;
    then: string;
    deepDive: string;
    cases: TestCase[];
  };
  toolkit: {
    eyebrow: string;
    heading: string;
    cells: { label: string; lines: string[]; highlight?: boolean }[];
  };
  history: {
    eyebrow: string;
    heading: string;
    intro: string;
    education: string;
    jobs: { dates: string; company: string; role: string }[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    command: string;
    email: string;
    linkedin: string;
    github: string;
    cv: string;
    note: string;
  };
}
