// Generated from design-handoff/content/*.json, then maintained by hand.
import type { QualityContent } from '../types';

export const quality: QualityContent = {
  "meta": {
    "title": "Live QA — this site’s own test results",
    "description": "This portfolio tests itself: every push runs Playwright, axe-core and Lighthouse in GitHub Actions, and only a green run deploys."
  },
  "hero": {
    "eyebrow": "LIVE QA · THIS SITE’S OWN TEST RESULTS",
    "heading": "This portfolio tests itself.",
    "intro": "Every push runs a Playwright suite in GitHub Actions: functional, accessibility, visual, responsive and performance checks. Here is the latest run, exactly as CI reported it.",
    "sampleBadge": "SAMPLE DATA · replaced by CI results at build time"
  },
  "latest": {
    "label": "Latest run",
    "passed": "PASSED",
    "failed": "FAILED",
    "flaky": "FLAKY",
    "duration": "DURATION",
    "headlines": {
      "pass": "All checks passing",
      "retry": "Passed, 1 test retried",
      "fail": "Run failed, deploy blocked"
    },
    "runPrefix": "run #",
    "blockingSuffix": " blocking issues"
  },
  "history": {
    "heading": "Last 20 runs",
    "legend": {
      "pass": "passed",
      "retry": "passed on retry",
      "fail": "failed"
    },
    "groupLabel": "Pick a run to see its details",
    "runLabelPrefix": "Run #",
    "showing": "Showing",
    "clickRun": "click a run to inspect it"
  },
  "suites": {
    "heading": "Suites",
    "status": "PASS",
    "passedSuffix": " passed",
    "items": {
      "smoke": {
        "name": "Smoke",
        "desc": "Every page loads, navigation and anchors work."
      },
      "a11y": {
        "name": "Accessibility",
        "desc": "WCAG 2.2 AA rules on every page."
      },
      "visual": {
        "name": "Visual regression",
        "desc": "Screenshot diffs against the approved baseline."
      },
      "responsive": {
        "name": "Responsive",
        "desc": "Phone, tablet and desktop viewports."
      },
      "interactions": {
        "name": "Interactions",
        "desc": "Fit check, test-run replay and run picker."
      },
      "links": {
        "name": "Broken links",
        "desc": "Every internal link and anchor resolves."
      }
    }
  },
  "lighthouse": {
    "eyebrow": "LIGHTHOUSE · MOBILE",
    "heading": "A release fails if performance drops below 90, or any other score below 100.",
    "labels": {
      "performance": "Performance",
      "accessibility": "Accessibility",
      "bestPractices": "Best practices",
      "seo": "SEO"
    }
  },
  "how": {
    "heading": "How it works",
    "steps": [
      {
        "label": "STEP 1",
        "name": "Open a pull request",
        "text": "Every change goes through a pull request, which triggers a GitHub Actions workflow."
      },
      {
        "label": "STEP 2",
        "name": "Run every suite",
        "text": "Playwright and axe-core test the built site in Docker; Lighthouse scores every page."
      },
      {
        "label": "STEP 3",
        "name": "Gate the deploy",
        "text": "Only a green run deploys, and its results are published to this page."
      }
    ],
    "ctaContact": "Want this for your product? Let’s talk",
    "ctaFramework": "Read the framework deep-dive"
  }
};
