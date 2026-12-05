// Generated from design-handoff/content/*.json, then maintained by hand.
import type { FrameworkContent } from '../types';

export const framework: FrameworkContent = {
  "meta": {
    "title": "Framework deep-dive — Avery Thao Huynh",
    "description": "How Avery designed an end-to-end Playwright framework for a multi-product travel platform: layers, feedback loops, repo structure and an example test."
  },
  "hero": {
    "back": "← Back to test cases",
    "eyebrow": "FRAMEWORK DEEP-DIVE · TC-001 · BAKUUN",
    "heading": "Anatomy of a test framework that runs on every release.",
    "intro": "How I designed the end-to-end framework for a multi-product travel platform: which layer owns what, how tests get written faster with an AI agent, and how production errors feed back into the suite.",
    "facts": [
      {
        "term": "STACK",
        "value": "Playwright · TypeScript"
      },
      {
        "term": "PATTERN",
        "value": "Page objects + fixtures"
      },
      {
        "term": "RUNS",
        "value": "CI, every release"
      },
      {
        "term": "ASSIST",
        "value": "Claude Code test agent"
      }
    ]
  },
  "architecture": {
    "eyebrow": "01 — ARCHITECTURE",
    "heading": "Each layer has one job.",
    "layersLabel": "Framework layers, from test to CI",
    "layers": [
      {
        "tag": "1 · SPECS",
        "name": "Test intent",
        "text": "Short, readable, business language."
      },
      {
        "tag": "2 · FIXTURES",
        "name": "Setup & auth",
        "text": "Fresh, isolated state per test."
      },
      {
        "tag": "3 · PAGES + API",
        "name": "Page objects, API clients",
        "text": "Own every locator and endpoint."
      },
      {
        "tag": "4 · RUNNER",
        "name": "Playwright",
        "text": "Parallel projects per product."
      },
      {
        "tag": "5 · CI",
        "name": "Release gate",
        "text": "Regression runs before each release.",
        "highlight": true
      }
    ],
    "loops": [
      {
        "label": "FEEDBACK LOOP · BEFORE THE CODE",
        "steps": [
          "Requirement",
          "Claude Code agent",
          "Draft cases + script",
          "QA review → Specs"
        ]
      },
      {
        "label": "FEEDBACK LOOP · AFTER THE RELEASE",
        "steps": [
          "Error in production",
          "Sentry alert",
          "Root cause",
          "New regression test"
        ]
      }
    ]
  },
  "structure": {
    "eyebrow": "02 — STRUCTURE",
    "heading": "A repo anyone can find their way around.",
    "treeLabel": "Repository structure",
    "tree": "# simplified\ne2e/\n├── tests/\n│   ├── smoke/            tagged @smoke\n│   └── regression/       one folder per product\n├── fixtures/             auth, data, page wiring\n├── pages/                page objects\n├── api/                  typed API clients\n├── data/                 factories, isolated per test\n├── agents/               Claude Code prompts\n└── playwright.config.ts",
    "decisions": [
      {
        "id": "D1",
        "title": "Page objects own locators; tests own intent",
        "text": "A UI change is fixed in one place, never in fifty specs."
      },
      {
        "id": "D2",
        "title": "Fixtures for setup, never shared state",
        "text": "Tests run in parallel and in any order without stepping on each other."
      },
      {
        "id": "D3",
        "title": "Set up through the API, assert through the UI",
        "text": "UI tests stay short and fast, and only test what the user sees."
      },
      {
        "id": "D4",
        "title": "AI drafts, humans approve",
        "text": "The agent speeds up writing; every generated test is reviewed like code."
      }
    ]
  },
  "example": {
    "eyebrow": "03 — WHAT A TEST LOOKS LIKE",
    "heading": "Five lines a product manager can read.",
    "text": "Fixtures hand the test everything it needs, so the spec reads like the user story it protects.",
    "codeLabel": "Example test",
    "code": "// illustrative\ntest('buyer books a room @regression', async ({ portal, bookingApi }) => {\n  const hotel = await bookingApi.seedHotel();\n  await portal.search(hotel.city);\n  await portal.book(hotel.rooms[0]);\n  await expect(portal.confirmation).toBeVisible();\n});"
  },
  "results": {
    "eyebrow": "04 — RESULTS",
    "metrics": [
      {
        "label": "REGRESSION RUN",
        "value": "Manual → every release"
      },
      {
        "label": "PRODUCTS COVERED",
        "value": "Whole suite"
      },
      {
        "label": "ESCAPED REGRESSIONS",
        "value": "Recurring → caught early"
      }
    ],
    "ctaHome": "← All test cases",
    "ctaQuality": "See this site test itself →"
  }
};
