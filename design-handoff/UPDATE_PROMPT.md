# Update prompt for Claude Code (repo already exists)

1. Replace the repo's `design-handoff/` folder with this one (delete the old folder first so removed files go too).
2. Commit that alone: `chore(design): update handoff to v2`.
3. In Claude Code, paste:

---

The design handoff in design-handoff/ has been updated to v2. Read the "Changes in this version (v2)" and "Illustrations" sections of design-handoff/HANDOFF.md, then compare with what is built so far.

Apply the changes:
1. Copy the illustrations into the repo (e.g. src/assets/illustrations/). Inline the hero SVG so it follows the light/dark theme; the case SVGs can be <img>.
2. Hero: put the workstation illustration in the right column and overlap the spec terminal on its lower edge, matching design-handoff/design/Main.dc.html.
3. Test case cards: add each case's illustration at the top of the left column.
4. Add the green icon tiles to the Startup / Scale-up / Enterprise columns, and to the 5 architecture boxes on the Framework page (if that page exists yet).
5. Do not add icons anywhere else.
6. Also re-check src/content against design-handoff/content/*.json for any text changes.

Update or add Playwright visual snapshots for the changed sections in both themes and both languages, and check that every illustration keeps role="img" and its aria-label. Show me the plan first, then work in small commits.
