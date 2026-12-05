// Generated from design-handoff/content/*.json, then maintained by hand.
import type { HomeContent } from '../types';

export const home: HomeContent = {
  "meta": {
    "title": "Avery Thao Huynh — QA Lead & Test Architect",
    "description": "QA Lead and Senior QA Engineer with nearly 7 years of experience: test strategy, QA teams and automation frameworks, from startups to enterprises."
  },
  "hero": {
    "status": "STATUS: OPEN TO REMOTE ROLES · HO CHI MINH CITY, VN",
    "headline": "I break software on purpose, so your users never have to.",
    "intro": "I’m Avery Thao Huynh, a QA Lead and Senior QA Engineer with nearly 7 years of experience. I build QA functions from the ground up: strategy, process, teams and the automation frameworks that hold it all together. I’ve worked across the whole range of environments, from early-stage startups to scale-ups and large enterprises, and I adapt how I work to each one.",
    "ctaWork": "See the test cases",
    "ctaContact": "Get in touch",
    "illustrationLabel": "Isometric illustration of a QA workstation: a desk with a monitor showing passing tests, a server rack running CI, and a bug caught under a glass"
  },
  "terminal": {
    "label": "Spec run: what Avery does",
    "filename": "avery.spec.ts",
    "command": "$ npx playwright test avery.spec.ts",
    "describe": "Avery — QA Lead / Test Architect",
    "rerun": "Re-run",
    "running": "▍ running…",
    "passingSuffix": " passing",
    "failing": "0 failing",
    "flaky": "0 flaky",
    "lines": [
      {
        "label": "builds QA functions from zero",
        "tag": "leadership"
      },
      {
        "label": "designs test strategy and process",
        "tag": "strategy"
      },
      {
        "label": "architects automation frameworks",
        "tag": "ui · e2e"
      },
      {
        "label": "validates APIs and integrations",
        "tag": "api"
      },
      {
        "label": "tests mobile apps and BLE devices",
        "tag": "mobile · iot"
      },
      {
        "label": "gates releases on performance",
        "tag": "k6"
      },
      {
        "label": "runs AI test agents",
        "tag": "claude code"
      }
    ]
  },
  "glance": {
    "label": "At a glance",
    "items": [
      {
        "term": "EXPERIENCE",
        "value": "~7 years"
      },
      {
        "term": "CURRENT ROLE",
        "value": "QA Lead"
      },
      {
        "term": "ENVIRONMENTS",
        "value": "Startup → Enterprise"
      },
      {
        "term": "WORK MODE",
        "value": "Remote · UTC+7"
      },
      {
        "term": "LANGUAGES",
        "value": "English · Vietnamese"
      }
    ]
  },
  "range": {
    "heading": "Tested in every kind of environment.",
    "axis": "TEAM SIZE · PROCESS MATURITY →",
    "tiers": [
      {
        "name": "STARTUP",
        "companies": "Watt · Boom · Aevice Health",
        "text": "Often the first or only QA. Build lean process and automation from zero, and move at product speed."
      },
      {
        "name": "SCALE-UP",
        "companies": "Bakuun · Netwealth",
        "text": "Bring structure as teams and products grow: SOPs, hiring, regression suites and release gates."
      },
      {
        "name": "ENTERPRISE",
        "companies": "NAB · Woven by Toyota · KMS · Nashtech",
        "text": "Deliver inside mature processes, compliance and distributed teams, with systems that run at scale."
      }
    ]
  },
  "domains": {
    "label": "Industries",
    "items": [
      "FINTECH",
      "BANKING",
      "INSURANCE",
      "MEDTECH",
      "EV CHARGING",
      "TRAVEL",
      "HOSPITALITY",
      "AUTOMOTIVE",
      "PAYMENTS"
    ]
  },
  "fit": {
    "eyebrow": "00 — FIT CHECK",
    "heading": "What are you hiring for?",
    "groupLabel": "Role you are hiring for",
    "match": "MATCH",
    "evidence": "EVIDENCE",
    "roles": [
      {
        "id": "lead",
        "label": "QA Lead",
        "pitch": "I build QA functions, not just test suites.",
        "skills": [
          "Test strategy",
          "SOPs & standards",
          "Hiring & mentoring",
          "Quality metrics",
          "Risk reporting"
        ],
        "points": [
          "Rebuilt QA at Bakuun with a four-phase roadmap",
          "Hired, onboarded and coached a new QA team",
          "Sole QA owning a regulated medtech product end to end"
        ],
        "cases": [
          {
            "id": "tc-001",
            "label": "TC-001 Bakuun"
          },
          {
            "id": "tc-002",
            "label": "TC-002 Aevice Health"
          },
          {
            "id": "tc-005",
            "label": "TC-005 Watt"
          }
        ]
      },
      {
        "id": "qae",
        "label": "QA Engineer",
        "pitch": "Thorough testing, from the first requirement to the release.",
        "skills": [
          "Manual & exploratory",
          "Regression",
          "API & integration",
          "Mobile",
          "SIT / UAT",
          "Automation"
        ],
        "points": [
          "Shift-left reviews of requirements and designs at Netwealth",
          "Led system integration testing before major releases at KMS",
          "Tested end-to-end rental flows and AI features at Boom"
        ],
        "cases": [
          {
            "id": "tc-002",
            "label": "TC-002 Aevice Health"
          },
          {
            "id": "tc-004",
            "label": "TC-004 Netwealth"
          }
        ]
      },
      {
        "id": "arch",
        "label": "Automation Architect",
        "pitch": "Frameworks that stay fast, and boring to maintain.",
        "skills": [
          "Playwright",
          "Cypress",
          "TypeScript",
          "Docker",
          "GitHub Actions"
        ],
        "points": [
          "Built frameworks from scratch at Bakuun, Netwealth and Watt",
          "Page objects, fixtures and isolated test data by default",
          "Suites run in CI on every build or release"
        ],
        "cases": [
          {
            "id": "tc-001",
            "label": "TC-001 Bakuun"
          },
          {
            "id": "tc-004",
            "label": "TC-004 Netwealth"
          },
          {
            "id": "tc-005",
            "label": "TC-005 Watt"
          }
        ]
      },
      {
        "id": "sdet",
        "label": "SDET",
        "pitch": "Hands on the keyboard, in the codebase every day.",
        "skills": [
          "TS / JS",
          "C#",
          "Java",
          "Python",
          "RestAssured",
          "K6"
        ],
        "points": [
          "Keycloak SSO, GraphQL interception and iframes at Woven by Toyota",
          "API suites with RestAssured, RestSharp and GraphQL",
          "Flaky-test triage through stable locators and retry analysis"
        ],
        "cases": [
          {
            "id": "tc-003",
            "label": "TC-003 Woven by Toyota"
          },
          {
            "id": "tc-004",
            "label": "TC-004 Netwealth"
          }
        ]
      },
      {
        "id": "ai",
        "label": "AI-assisted QA",
        "pitch": "AI in testing, used with judgement.",
        "skills": [
          "Claude Code",
          "GitHub Copilot",
          "AI test agents",
          "Testing AI features"
        ],
        "points": [
          "Built an AI test agent workflow with Claude Code at Bakuun",
          "Shared Copilot prompt patterns with the Netwealth team",
          "Validated AI guest replies and task creation at Boom"
        ],
        "cases": [
          {
            "id": "tc-001",
            "label": "TC-001 Bakuun"
          },
          {
            "id": "tc-004",
            "label": "TC-004 Netwealth"
          }
        ]
      }
    ]
  },
  "approach": {
    "eyebrow": "01 — APPROACH",
    "heading": "How I rebuild quality: four phases, in order.",
    "intro": "The roadmap I use when a team’s QA needs rebuilding from scratch. Each phase earns the right to start the next.",
    "phases": [
      {
        "label": "PHASE 1",
        "name": "Stabilize",
        "text": "Assess the current state, stop the bleeding in production and put a baseline regression suite in place."
      },
      {
        "label": "PHASE 2",
        "name": "Structure",
        "text": "SOPs, test standards and a release-quality bar, plus the right people hired, onboarded and coached."
      },
      {
        "label": "PHASE 3",
        "name": "Automate",
        "text": "A maintainable framework running in CI on every release, sped up by AI test agents."
      },
      {
        "label": "PHASE 4",
        "name": "Govern",
        "text": "Quality metrics, production monitoring and clear risk reporting, so stakeholders see the truth early."
      }
    ],
    "pyramid": {
      "label": "Test pyramid: unit at the base, then API and integration, then UI end-to-end, with exploratory testing at the top; performance testing runs alongside as a release gate",
      "exploratory": "EXPLORATORY",
      "ui": "UI / E2E · Playwright · Cypress · Appium",
      "api": "API / INTEGRATION · RestAssured · GraphQL",
      "unit": "UNIT · owned with developers",
      "performance": "PERFORMANCE GATE · K6 · JMeter · Gatling",
      "caption": "fig. 1 — where each check should live"
    }
  },
  "work": {
    "eyebrow": "02 — SELECTED WORK",
    "heading": "Five projects, written up as test cases.",
    "summary": "5 cases · all passed",
    "passed": "PASSED",
    "given": "GIVEN",
    "when": "WHEN",
    "then": "THEN",
    "deepDive": "Read the framework deep-dive →",
    "cases": [
      {
        "id": "tc-001",
        "scene": "bakuun",
        "sceneLabel": "Isometric hotel with a suitcase and booking card, protected by a green check",
        "meta": "TC-001 · BAKUUN · 2026–NOW",
        "title": "Rebuilding QA from scratch for a global B2B travel platform",
        "tags": [
          "QA Lead",
          "Playwright + TS",
          "Claude Code",
          "Sentry"
        ],
        "given": "A multi-product suite connecting hotels and travel buyers, with no structured QA and regression bugs recurring in production.",
        "when": "I ran the Stabilize → Govern roadmap: wrote the SOPs, hired the QA team, built a Playwright framework in CI and an AI test agent workflow.",
        "then": "The first regression suite covering the whole product suite now runs on every release, and Sentry catches errors in production early.",
        "deepDive": true
      },
      {
        "id": "tc-002",
        "scene": "aevice",
        "sceneLabel": "Isometric wearable sensor sending a Bluetooth signal to a phone and a backend server",
        "meta": "TC-002 · AEVICE HEALTH · 2026–NOW",
        "title": "Sole QA for an FDA-cleared wearable stethoscope",
        "tags": [
          "Medtech",
          "BLE / IoT",
          "iOS · Android · Web"
        ],
        "given": "A new product team building remote respiratory monitoring: an IoT sensor, mobile and web apps and backend, in a regulated medical-device setting.",
        "when": "I defined a strategy for sensor-to-app data over Bluetooth through to the backend, and set up a lean QA process for a small team.",
        "then": "Quality is owned end to end, with test artifacts traceable to requirements and release risks reported clearly to the client.",
        "deepDive": false
      },
      {
        "id": "tc-003",
        "scene": "woven",
        "sceneLabel": "Isometric city block with buildings, a road and a green car, with a login window floating in front",
        "meta": "TC-003 · WOVEN BY TOYOTA · 2026",
        "title": "E2E automation for the apps of Toyota Woven City",
        "tags": [
          "Automotive",
          "Playwright · Cypress",
          "GitHub Actions"
        ],
        "given": "An e-commerce site and a group messaging and calendar app for residents, with SSO, GraphQL and embedded iframes.",
        "when": "I built Page Object suites that handle Keycloak SSO, GraphQL interception and iframe scopes, running in Docker on GitHub Actions.",
        "then": "Fewer flaky tests and a more reliable pipeline, through stable locators, isolated test data and retry analysis.",
        "deepDive": false
      },
      {
        "id": "tc-004",
        "scene": "netwealth",
        "sceneLabel": "Isometric finance dashboard with a bar chart, a load gauge and a green release gate",
        "meta": "TC-004 · NETWEALTH · 2025–26",
        "title": "Shift-left quality for a wealth platform rebuild",
        "tags": [
          "Fintech",
          "Playwright · C#",
          "K6",
          "GitHub Copilot"
        ],
        "given": "A complete UI redevelopment and backend refactor of the Portfolio feature, on a microservice architecture.",
        "when": "I reviewed requirements and designs before code, built the regression framework from the ground up and made K6 load tests a release gate.",
        "then": "Less rework in QA and much less manual regression each sprint. GitHub Copilot now drafts test cases, page objects and test data, and the team shares my prompt patterns.",
        "deepDive": false
      },
      {
        "id": "tc-005",
        "scene": "watt",
        "sceneLabel": "Isometric EV charger plugged into a parked car, with a phone app and a green check",
        "meta": "TC-005 · WATT · 2024–25",
        "title": "Leading automation for an EV charging platform",
        "tags": [
          "Automation Lead",
          "Playwright · Appium",
          "OCPP"
        ],
        "given": "A charge point management system, a platform for property owners and a driver app, running OCPP chargers across many sites.",
        "when": "I set the automation strategy, built the framework from scratch with team coding standards, and automated onboarding, charging sessions and payments.",
        "then": "Web, mobile and API suites give feedback in CI on every build, with coverage and quality reported to stakeholders.",
        "deepDive": false
      }
    ]
  },
  "toolkit": {
    "eyebrow": "03 — TOOLKIT",
    "heading": "The coverage matrix.",
    "cells": [
      {
        "label": "LANGUAGES & BDD",
        "lines": [
          "TypeScript / JavaScript",
          "C# · Java · Python",
          "SpecFlow · Cucumber"
        ]
      },
      {
        "label": "WEB UI",
        "lines": [
          "Playwright · Cypress",
          "Selenium · WebdriverIO",
          "Robot Framework"
        ]
      },
      {
        "label": "MOBILE & IOT",
        "lines": [
          "Appium · BrowserStack",
          "BLE / IoT device testing",
          "OCPP (EV chargers)"
        ]
      },
      {
        "label": "API & DATA",
        "lines": [
          "RestAssured · RestSharp",
          "Postman · GraphQL",
          "SQL Server · PostgreSQL · MongoDB"
        ]
      },
      {
        "label": "PERFORMANCE",
        "lines": [
          "K6",
          "JMeter",
          "Gatling"
        ]
      },
      {
        "label": "CI/CD & CLOUD",
        "lines": [
          "GitHub Actions · Jenkins",
          "Azure Pipelines · Harness",
          "Docker · Azure · AWS"
        ]
      },
      {
        "label": "QUALITY OPS",
        "lines": [
          "Sentry · Datadog · Splunk",
          "TestRail · Zephyr · qTest",
          "Jira · Allure TestOps"
        ]
      },
      {
        "label": "AI IN TESTING",
        "lines": [
          "Claude Code · Claude",
          "GitHub Copilot",
          "AI test agents"
        ],
        "highlight": true
      }
    ]
  },
  "history": {
    "eyebrow": "04 — HISTORY",
    "heading": "Build log.",
    "intro": "Every build green, from payments and banking to medtech, travel and automotive.",
    "education": "EDUCATION — Bachelor of Management Information Systems",
    "jobs": [
      {
        "dates": "Apr 2026 – now",
        "company": "Bakuun",
        "role": "QA Lead · Travel tech"
      },
      {
        "dates": "Oct 2026 – now",
        "company": "Aevice Health",
        "role": "Test Lead · Freelance"
      },
      {
        "dates": "Apr – Oct 2026",
        "company": "Woven by Toyota",
        "role": "Sr QA Automation · Freelance"
      },
      {
        "dates": "Sep 2025 – May 2026",
        "company": "Boom",
        "role": "QA Engineer · Freelance"
      },
      {
        "dates": "Jan 2025 – Mar 2026",
        "company": "Netwealth",
        "role": "Senior QA Engineer · Fintech"
      },
      {
        "dates": "Dec 2024 – Nov 2025",
        "company": "Watt",
        "role": "Automation Lead · Freelance"
      },
      {
        "dates": "May 2023 – Jan 2025",
        "company": "NAB Innovation Centre VN",
        "role": "Quality Engineering Analyst · Banking"
      },
      {
        "dates": "Dec 2021 – May 2023",
        "company": "KMS Technology",
        "role": "Senior Test Engineer · Insurance"
      },
      {
        "dates": "Feb 2020 – Nov 2021",
        "company": "Nashtech Global",
        "role": "Automation Test Engineer · Payments"
      }
    ]
  },
  "contact": {
    "eyebrow": "05 — CONTACT",
    "heading": "Let’s ship something that holds up.",
    "command": "$ hire avery --remote --role=\"QA Lead\"",
    "email": "[YOUR EMAIL]",
    "linkedin": "LinkedIn ↗",
    "github": "GitHub ↗",
    "cv": "Download CV ↓",
    "note": "English and Vietnamese · UTC+7 · Remote-friendly"
  }
};
