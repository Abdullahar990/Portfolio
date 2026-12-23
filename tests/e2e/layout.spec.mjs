import { expect, test } from '@playwright/test';
import {
  WIDTHS,
  expectAccessible,
  expectLayout,
  expectTouchTargets,
  watch,
} from '../checks.mjs';
import { PAGES, allow404 } from './pages.mjs';

for (const [name, path] of Object.entries(PAGES)) {
  test(`${name}: layout at every width, touch targets and axe`, async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const noProblems = watch(page, { allow: allow404 });
    await page.goto(path);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: width < 700 ? 844 : 900 });
      await expectLayout(page);
    }
    await expectTouchTargets(page);
    await expectAccessible(page);
    noProblems();
  });
}

test('the open menu fits at every phone width', async ({ page, viewport }) => {
  test.skip(viewport.width >= 800, 'the menu is for narrow windows');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  for (const width of [320, 390, 768]) {
    await page.setViewportSize({ width, height: 640 });
    await expectLayout(page);
    await expectTouchTargets(page);
  }
  await expectAccessible(page);
});

test('the bar stays put and the content runs underneath', async ({ page }) => {
  for (const path of ['/', '/projects/check-inn', '/notebooks']) {
    await page.goto(path);
    await page.evaluate(() => scrollTo({ top: 1500, behavior: 'instant' }));
    const bar = page.locator('[data-refract]');
    await expect(bar).toBeInViewport();
    expect((await bar.boundingBox()).y).toBeCloseTo(10, 0);
  }
});
