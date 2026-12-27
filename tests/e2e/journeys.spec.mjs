import { expect, test } from '@playwright/test';
import { watch } from '../checks.mjs';
import { moves } from './pages.mjs';

test('the two lead projects offer the live demo first, then the case study', async ({ page }) => {
  const noProblems = watch(page);
  await page.goto('/');
  const leads = page.locator('.featured-project');
  await expect(leads.locator('h3')).toHaveText(['Vehicle Counter', 'Check INN, Chill Out']);
  for (const lead of await leads.all()) {
    const actions = lead.locator('.project-actions a');
    await expect(actions).toHaveText(['Live demo', 'Read the case study']);
    await expect(actions.first()).toHaveAttribute('href', /^https:\/\/abdullah-/);
  }
  await expect(page.locator('.project-row h3')).toHaveText([
    'Guardian Sense',
    'Health Appointments',
    'Spare Parts Management',
    'Disease Prediction System',
    'Campus Polls',
    'Forest Segmentation',
    'License Plate Reader',
    'Face Mask Detection',
  ]);
  await expect(page.locator('.project-row').first()).toContainText('prototype');
  await expect(page.locator('.project-row').first()).not.toContainText(/0\.\d{3}/);
  await leads.first().getByRole('link', { name: 'Read the case study' }).click();
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Vehicle Counter');
  await expect(page.getByText('Screenshot of the live demo')).toBeVisible();
  noProblems();
});

test('GuardianSense keeps its figures and limits in the case study', async ({ page }) => {
  await page.goto('/projects/guardiansense');
  for (const figure of ['0.803 / 0.626', '0.527 / 0.670', '0.441 / 0.351', '0.998 / 0.992'])
    await expect(page.locator('.case-facts')).toContainText(figure);
  await expect(page.locator('.case-scope')).toContainText('not ready for real use');
});

test('the sculpture can be paused and played', async ({ page, viewport, browserName }) => {
  test.skip(viewport.width < 600, 'phones get the still drawing');
  await page.goto('/');
  test.skip(!(await moves(page, browserName)), 'no 3D graphics here');
  await page.getByRole('button', { name: 'Pause sculpture animation' }).click();
  const play = page.getByRole('button', { name: 'Play sculpture animation' });
  await expect(play).toHaveAttribute('aria-pressed', 'true');
});

test('reduced motion: no canvas and no button', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.sculpture-fallback')).toBeAttached();
  await expect(page.locator('canvas, .visual-pause')).toHaveCount(0);
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('navigation, lead projects and pictures are all there', async ({ page, viewport }) => {
    await page.goto('/');
    const nav = page.locator(viewport.width < 800 ? '.no-js-navigation' : '.desktop-navigation');
    for (const name of ['Work', 'About', 'Experience', 'Contact', 'Résumé'])
      await expect(nav.getByRole('link', { name })).toBeVisible();
    await expect(page.locator('.menu-toggle')).toBeHidden();
    const bar = await page.getByRole('navigation', { name: 'Main navigation' }).boundingBox();
    const role = await page.locator('.hero-role').boundingBox();
    expect(bar.y + bar.height).toBeLessThanOrEqual(role.y);
    await expect(page.locator('.featured-project')).toHaveCount(2);
    await page.goto('/projects/check-inn');
    await expect(page.locator('.case-shots img')).toHaveCount(2);
  });
});

test('a browser without 3D graphics gets the still drawing, no button for it and no errors', async ({
  page,
  viewport,
}) => {
  test.skip(viewport.width < 600, 'phones always get the still drawing');
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (kind, ...rest) {
      return /webgl/.test(kind) ? null : original.call(this, kind, ...rest);
    };
  });
  const noProblems = watch(page);
  await page.goto('/');
  await expect(page.locator('.sculpture-fallback')).toBeVisible();
  await page.waitForLoadState('networkidle');
  await expect(page.locator('.visual-pause')).toHaveCount(0);
  await expect(page.locator('.visual-footer')).toContainText('A study in layers');
  noProblems();
});
