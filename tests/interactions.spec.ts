import { test, expect } from '@playwright/test';
import { HomePage } from './pages/HomePage';
import { QualityPage } from './pages/QualityPage';
import sample from '../src/data/results.sample.json' with { type: 'json' };

const STEP_MS = 360;

test.describe('Spec terminal', () => {
  test.describe('with motion allowed', () => {
    test.use({ reducedMotion: 'no-preference' });

    test('reveals the lines one by one, then reports all passing', async ({ page }) => {
      await page.clock.install();
      const home = new HomePage(page, 'en');
      await home.goto();
      const total = home.home.terminal.lines.length;

      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(0);
      await page.clock.runFor(STEP_MS * 3);
      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(3);
      await expect(home.passingCount).toHaveText(`3${home.home.terminal.passingSuffix}`);
      await expect(page.getByText(home.home.terminal.running)).toBeVisible();

      await page.clock.runFor(STEP_MS * (total + 1 - 3));
      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(total);
      await expect(home.passingCount).toHaveText(`${total}${home.home.terminal.passingSuffix}`);
      await expect(page.getByText(home.home.terminal.running)).toBeHidden();
    });

    test('Re-run replays the run from the start', async ({ page }) => {
      await page.clock.install();
      const home = new HomePage(page, 'en');
      await home.goto();
      const total = home.home.terminal.lines.length;
      await page.clock.runFor(STEP_MS * (total + 1));
      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(total);

      await home.rerun.click();
      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(0);
      await page.clock.runFor(STEP_MS * (total + 1));
      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(total);
    });
  });

  test.describe('with reduced motion', () => {
    test.use({ reducedMotion: 'reduce' });

    test('shows every line at once, on load and on Re-run', async ({ page }) => {
      const home = new HomePage(page, 'vi');
      await home.goto();
      const total = home.home.terminal.lines.length;
      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(total);
      await expect(page.getByText(home.home.terminal.running)).toBeHidden();
      await home.rerun.click();
      await expect(home.terminalLines.filter({ visible: true })).toHaveCount(total);
    });
  });
});

test.describe('Fit check', () => {
  test('each role button shows its own pitch and evidence', async ({ page }) => {
    const home = new HomePage(page, 'en');
    await home.goto();
    const roles = home.home.fit.roles;

    await expect(home.roleButton(roles[0]!.label)).toHaveAttribute('aria-pressed', 'true');
    for (const role of roles) {
      await home.roleButton(role.label).click();
      await expect(home.roleButton(role.label)).toHaveAttribute('aria-pressed', 'true');
      await expect(home.visibleRolePanel).toHaveCount(1);
      await expect(home.visibleRolePanel).toContainText(role.pitch);
      for (const other of roles.filter((r) => r.id !== role.id)) {
        await expect(home.roleButton(other.label)).toHaveAttribute('aria-pressed', 'false');
      }
    }
  });

  test('works from the keyboard', async ({ page }) => {
    const home = new HomePage(page, 'en');
    await home.goto();
    const second = home.home.fit.roles[1]!;
    await home.roleButton(second.label).focus();
    await page.keyboard.press('Enter');
    await expect(home.roleButton(second.label)).toHaveAttribute('aria-pressed', 'true');
    await expect(home.visibleRolePanel).toContainText(second.pitch);
  });

  test('a case link jumps to that test case', async ({ page }) => {
    const home = new HomePage(page, 'en');
    await home.goto();
    const role = home.home.fit.roles.find((r) => r.cases.length > 1)!;
    const target = role.cases.at(-1)!;
    await home.roleButton(role.label).click();
    await home.visibleRolePanel.getByRole('link', { name: `${target.label} →` }).click();
    await expect(page).toHaveURL(new RegExp(`#${target.id}$`));
    await expect(page.locator(`article#${target.id}`)).toBeInViewport();
  });
});

test.describe('Run picker', () => {
  const runs = sample.runs;
  const latest = runs.at(-1)!;
  const failed = runs.find((r) => r.status === 'fail')!;

  test('starts on the latest run', async ({ page }) => {
    const q = new QualityPage(page, 'en');
    await q.goto();
    await expect(q.runButtons).toHaveCount(runs.length);
    await expect(q.runButton(latest.id)).toHaveAttribute('aria-pressed', 'true');
    await expect(q.latestRun).toContainText(q.t.latest.headlines[latest.status as 'pass']);
  });

  test('picking a failed run shows its details', async ({ page }) => {
    const q = new QualityPage(page, 'en');
    await q.goto();
    await q.runButton(failed.id).click();

    await expect(q.runButton(failed.id)).toHaveAttribute('aria-pressed', 'true');
    await expect(q.runButton(latest.id)).toHaveAttribute('aria-pressed', 'false');
    await expect(q.latestRun).toContainText(q.t.latest.headlines.fail);
    await expect(q.latestRun.locator('[data-field="failed"]')).toHaveText(String(failed.failed));
    await expect(q.latestRun.locator('[data-field="passed"]')).toHaveText(String(failed.passed));
    await expect(q.showing).toContainText(`${q.t.latest.runPrefix}${failed.id}`);
  });

  test('labels every run with its number and result', async ({ page }) => {
    const q = new QualityPage(page, 'vi');
    await q.goto();
    for (const run of runs) {
      await expect(q.runButton(run.id)).toHaveAccessibleName(
        `${q.t.history.runLabelPrefix}${run.id}, ${q.t.history.legend[run.status as 'pass']}`,
      );
    }
  });
});
