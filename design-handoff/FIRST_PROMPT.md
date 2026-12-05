# First prompt for Claude Code

1. Create an empty folder, e.g. `avery-portfolio`, and `git init` it.
2. Unzip this kit into it as `design-handoff/`, and copy `design-handoff/CLAUDE.md` to the repo root.
3. Start Claude Code in that folder and paste:

---

Read CLAUDE.md and everything in design-handoff/ (start with HANDOFF.md).

Build phase 1 of my portfolio site:

1. Scaffold an Astro + TypeScript (strict) project in this folder, static output.
2. Copy design-handoff/tokens/tokens.css to src/styles/ and load the three Google Fonts.
3. Convert design-handoff/content/*.json into typed content files under src/content/ (en + vi), with readable keys instead of k0, k1….
4. Build the base layout: header with menu, EN/VI switch (routes /en and /vi) and light/dark theme switch (no flash on load, remembers choice).
5. Build the Home page section by section to match design-handoff/design/Main.dc.html, in both languages and both themes.
6. Set up Playwright with page objects and write smoke, accessibility and responsive tests for Home.

Work in small steps and commit after each one. Before you start, show me your plan and the folder structure, and wait for my OK.

---

Next phases to ask for later:
- Phase 2: Framework page + Live QA page (sample data first)
- Phase 3: GitHub Actions CI (tests + Lighthouse), results.json, and wire the Live QA page to real results
- Phase 4: deploy (Cloudflare Pages or Vercel), custom domain, SEO and link-preview image
