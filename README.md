# averyqa.com

Portfolio of Avery Thao Huynh, QA Lead and test architect. The site is itself a showcase of QA practice: it is built, then tested on every change.

- **Stack:** Astro (static output), TypeScript strict, plain CSS with design tokens, self-hosted fonts
- **Languages:** English (`/en/`) and Vietnamese (`/vi/`), light and dark themes
- **Tests:** Playwright with page objects — smoke, accessibility (axe, WCAG 2.2 AA), responsive (390–1440px), interactions, visual regression

## Run it locally

Requires Node 24 (see `.nvmrc`).

```sh
nvm use
npm ci
npm run dev          # http://localhost:4321
npm run check        # typecheck + lint
npx playwright install chromium
npm test             # builds the site and runs every suite
```

Update visual baselines after an intended design change: `npm run test:update-snapshots`.

## Structure

```
src/content/    all copy, typed, EN + VI (never hard-coded in components)
src/data/       CI results that feed the Live QA page (sample data for now)
src/components/ sections per page
src/pages/      /[lang]/, /[lang]/framework/, /[lang]/quality/
tests/          specs + page objects (tests/pages/)
design-handoff/ the approved design this site is built from
```
