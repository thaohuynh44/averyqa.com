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
    contact: string;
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

export type CaseScene = 'bakuun' | 'aevice' | 'woven' | 'netwealth' | 'watt';

export interface TestCase {
  id: string;
  /** Illustration file: src/assets/illustrations/case-<scene>.dark.svg */
  scene: CaseScene;
  /** Accessible name of the illustration. */
  sceneLabel: string;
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
  hero: {
    status: string;
    headline: string;
    intro: string;
    ctaWork: string;
    ctaContact: string;
    /** Accessible name of the workstation illustration. */
    illustrationLabel: string;
  };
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

export interface FrameworkContent {
  meta: { title: string; description: string };
  hero: {
    back: string;
    eyebrow: string;
    heading: string;
    intro: string;
    facts: { term: string; value: string }[];
  };
  architecture: {
    eyebrow: string;
    heading: string;
    layersLabel: string;
    layers: { tag: string; name: string; text: string; highlight?: boolean }[];
    loops: { label: string; steps: string[] }[];
  };
  structure: {
    eyebrow: string;
    heading: string;
    treeLabel: string;
    /** Repo tree, one line per entry; a note follows two or more spaces. */
    tree: string;
    decisions: { id: string; title: string; text: string }[];
  };
  example: {
    eyebrow: string;
    heading: string;
    text: string;
    codeLabel: string;
    code: string;
  };
  results: {
    eyebrow: string;
    metrics: { label: string; value: string }[];
    ctaHome: string;
    ctaQuality: string;
  };
}

export type RunStatus = 'pass' | 'retry' | 'fail';
export type SuiteId = 'smoke' | 'a11y' | 'visual' | 'responsive' | 'interactions' | 'links';
export type LighthouseKey = 'performance' | 'accessibility' | 'bestPractices' | 'seo';

export interface QualityContent {
  meta: { title: string; description: string };
  hero: { eyebrow: string; heading: string; intro: string; sampleBadge: string };
  latest: {
    label: string;
    passed: string;
    failed: string;
    flaky: string;
    duration: string;
    headlines: Record<RunStatus, string>;
    /** Prefix for a run id in text, e.g. "run #" → "run #147". */
    runPrefix: string;
    blockingSuffix: string;
  };
  history: {
    heading: string;
    legend: Record<RunStatus, string>;
    groupLabel: string;
    /** Prefix for a run's button label, e.g. "Run #" → "Run #147, passed". */
    runLabelPrefix: string;
    showing: string;
    clickRun: string;
  };
  suites: {
    heading: string;
    status: string;
    passedSuffix: string;
    items: Record<SuiteId, { name: string; desc: string }>;
  };
  lighthouse: {
    eyebrow: string;
    heading: string;
    labels: Record<LighthouseKey, string>;
  };
  how: {
    heading: string;
    steps: { label: string; name: string; text: string }[];
    ctaContact: string;
    ctaFramework: string;
  };
}
