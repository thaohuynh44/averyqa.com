# Avery portfolio — design handoff (v2)

Everything needed to build the real site from the design canvas.

## What's in this folder

| Path | What it is |
|---|---|
| `design/Main.dc.html` | Home page design (source of truth for layout and styles) |
| `design/Framework.dc.html` | Framework deep-dive page |
| `design/Quality.dc.html` | Live QA dashboard page |
| `design/canvas.json` | Canvas index (page names and sizes) |
| `tokens/tokens.css` | Colours (light + dark), fonts, spacing |
| `content/*.json` | Every piece of text in **English and Vietnamese**, plus data built in code (roles, spec lines, suites) |
| `illustrations/` | Isometric scenes as SVG: hero workstation + 5 case scenes, plus the Python that draws them (`source/`) |
| `CLAUDE.md` | Drop into the repo root: project rules for Claude Code |
| `FIRST_PROMPT.md` | The first message to paste into Claude Code (new repo) |
| `UPDATE_PROMPT.md` | The message to paste if the repo already exists (apply this version) |

## Changes in this version (v2)

1. **Hero illustration:** isometric QA workstation in the hero's right column; the spec terminal now overlaps the bottom of it (`margin-top: -96px`).
2. **Case study illustrations:** each of the 5 test-case cards shows its own isometric scene at the top of the left column (max-width 240px). They replace the small icon tiles.
3. **Environment icons:** the Startup / Scale-up / Enterprise columns each have a 48px green tile with a line icon (rocket, rising chart, building).
4. **Framework page:** the 5 architecture boxes each have a 40px green tile with a line icon.
5. Icons were tried elsewhere and **removed on purpose**. Don't add icons to the at-a-glance row, domain strip, fit check, roadmap, toolkit, contact or dashboard suites.

## Illustrations

| File | Where | Theme |
|---|---|---|
| `hero-workstation.theme.svg` | Home hero | Uses `var(--ink)`, `var(--bg)`, `var(--card)`, `var(--line)`, so it follows light/dark. **Inline it** (don't use `<img>`), or the CSS variables won't apply |
| `hero-workstation.light/.dark.svg` | Same scene, fixed colours | For an `<img>`, social preview or CV |
| `case-<name>.dark.svg` | Test case cards (always-dark section) | Fixed dark palette; `<img>` is fine |
| `case-<name>.light.svg` | Spare light versions | — |

Style rules for any new scene: 30° isometric, 1.6px outlines, flat faces, grid floor plate, green `#4ADE80` as the only accent, orange `#E8501C` only for bugs. To make a new one, extend `illustrations/source/vignettes.py` (`python3 vignettes.py <scene> <light|dark|theme> > out.svg`). Every SVG has `role="img"` and an `aria-label`; keep both.

### How to read the design files

They use the design tool's own template syntax. It is NOT framework code, just a reference:

- `{{ t.k12 }}` → a translated string. Look up `k12` in `content/<Page>.json` → `strings`.
- `{{ accent }}`, `{{ themeClass }}` → theme values (see `tokens.css`).
- `<sc-for list="{{ items }}" as="x">` → a loop; `<sc-if value="{{ cond }}">` → a condition.
- `var(--ink)`, `var(--bg)` … → the tokens in `tokens.css`.
- The `<script type="text/x-dc">` block holds behaviour: the spec-terminal animation, fit-check state, run picker.

## Pages and sections

**Home (`/en/`, `/vi/`)**
1. Sticky header: logo, menu (Approach, Work, Framework, Live QA, History), Download CV, EN/VI switch, theme switch
2. Hero: status line, headline, intro, two buttons, **spec terminal** (lines appear one by one on load; "Re-run" replays it)
3. At a glance: 5 facts
4. Range of environments: Startup → Scale-up → Enterprise bar with companies
5. Domain strip
6. **Fit check**: 5 role buttons; panel shows pitch, skills, evidence and links to cases
7. Approach: 4-phase roadmap + test pyramid
8. Selected work: 5 test cases (Given / When / Then), dark section
9. Toolkit: 8-cell coverage matrix
10. Build log: 9 roles + education
11. Contact: green section, links, CV download
12. Footer

**Framework (`/[lang]/framework`)**: hero + facts, architecture diagram with 2 feedback loops, repo structure + 4 design decisions, example test, results (placeholders).

**Live QA (`/[lang]/quality`)**: latest run, last 20 runs (clickable), 6 suites, Lighthouse rings, how it works. **Uses sample data in the design.** The real site must read `results.json` produced by CI.

## Behaviour rules

- **Theme:** follow `prefers-color-scheme` on first visit, remember the choice in `localStorage`, set `data-theme` on `<html>` before first paint (no flash).
- **Language:** separate URLs `/en/…` and `/vi/…`, `<html lang>` set per page, `hreflang` links, the switch keeps the current page. `/` redirects by browser language, default `en`.
- **Motion:** spec-terminal animation respects `prefers-reduced-motion` (show all lines at once).
- **Accessibility:** real `<button>`/`<a>`, `aria-pressed` on toggles, 44px minimum touch targets, colour contrast as in tokens (already checked to 4.5:1).
- **Responsive:** every section stacks on phones (the design uses flex-wrap / auto-fit grids); test at 390, 768, 1280, 1440.

## Still to fill in

Email, LinkedIn, GitHub, CV PDF, and real numbers for the case-study results (`[BEFORE] → [AFTER]`).
