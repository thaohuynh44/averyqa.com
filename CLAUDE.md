# Project: Avery Thao Huynh — QA portfolio

Personal portfolio for a QA Lead / test architect. The site itself is a showcase of QA practice, so code quality and tests matter as much as looks.

## Stack
- Astro (static output), TypeScript strict
- Plain CSS with custom properties from `src/styles/tokens.css` (no Tailwind)
- Interactive parts as small client-side islands only: spec terminal, fit check, theme/language switch, run picker
- Playwright + @axe-core/playwright for tests, Lighthouse CI for performance
- GitHub Actions CI; deploy only when all checks pass

## Design source
- `design-handoff/` holds the approved design. Match `design-handoff/design/*.dc.html` for layout, spacing and styling.
- All text comes from `src/content/` (EN + VI). Never hard-code copy in components.
- Colours only through tokens. Text on the green accent is always #121212.

## i18n
- Routes: `/en/...` and `/vi/...`. Keep tech terms (QA Lead, regression, framework, CI) in English in Vietnamese copy.
- Every new string needs both languages.

## Testing rules
- Page Object Model in `tests/pages/`; specs in `tests/*.spec.ts` describe user intent.
- Every PR: smoke, accessibility (zero axe violations), responsive (390/768/1280/1440), interactions, visual snapshots for light and dark in both languages.
- No `waitForTimeout`. Use role-based locators.

## Conventions
- Small commits with clear messages (Conventional Commits).
- Run `npm run check` (typecheck + lint) and `npx playwright test` before saying a task is done.
- Don't add dependencies without saying why.
