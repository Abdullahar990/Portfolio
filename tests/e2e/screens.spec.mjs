import { expect, test } from '@playwright/test';

async function shot(page, name) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    // Only what is in the window: a lazy image scrolled past may never load.
    const near = [...document.images].filter((i) => {
      const box = i.getBoundingClientRect();
      return box.bottom > 0 && box.top < innerHeight;
    });
    await Promise.all(near.map((i) => i.decode().catch(() => {})));
  });
  await expect(page).toHaveScreenshot(`${name}.png`);
}
const scrollTo = (page, selector) =>
  // As a jump to an anchor lands: under the bar, not behind it.
  page.locator(selector).evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));

test.describe('@screens', () => {
  // Reduced motion also leaves out the moving sculpture.
  test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

  test('home: top, projects, over the dark section and the menu', async ({ page, viewport }) => {
    await page.goto('/');
    await shot(page, 'home');
    await scrollTo(page, '#projects');
    await shot(page, 'home-projects');
    await scrollTo(page, '#contact');
    await shot(page, 'home-dark');
    if (viewport.width < 800) {
      await page.goto('/');
      await page.getByRole('button', { name: 'Open navigation menu' }).click();
      await shot(page, 'menu');
    }
  });

  test('case study and notebooks', async ({ page }) => {
    await page.goto('/projects/check-inn');
    await shot(page, 'case');
    await scrollTo(page, '.case-shots');
    await shot(page, 'case-pictures');
    await page.goto('/notebooks');
    await shot(page, 'notebooks');
  });
});
