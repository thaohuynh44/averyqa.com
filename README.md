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

Update visual baselines after an intended design change:

- macOS (local runs): `npm run test:update-snapshots`
- Linux (CI): push your branch, then `npm run test:update-snapshots:linux`. It runs the
  "Update Linux snapshots" workflow on GitHub's runner and downloads the images; review and commit them.

Other checks CI runs, also available locally after `npm run build`:

```sh
npm run lighthouse   # Lighthouse on all 6 pages; perf >= 90, a11y / best practices / SEO = 100
npm run links        # every link and anchor in dist/
```

## CI

Every push and pull request runs `.github/workflows/ci.yml`: typecheck + lint + build, Playwright,
Lighthouse budgets and a link check. All four must pass before a pull request can merge into `main`
(direct pushes to `main` are blocked). A final job turns the reports into the data behind the
Live QA page (`scripts/build-results.ts`); on `main` it appends the run to the `qa-results` branch.

## Structure

```
src/content/    all copy, typed, EN + VI (never hard-coded in components)
src/data/       Live QA data: types, validator, sample (CI writes results.json)
src/components/ sections per page
src/pages/      /[lang]/, /[lang]/framework/, /[lang]/quality/
tests/          specs + page objects (tests/pages/)
scripts/        CI helpers (results builder, Linux snapshot updater)
design-handoff/ the approved design this site is built from
```
