import { expect, test } from '@playwright/test';
import { expectLinks } from '../checks.mjs';

test('every internal link and image answers, on every page', async ({ page, request }) => {
  test.setTimeout(120_000);
  const seen = ['/'];
  for (const path of seen) {
    await page.goto(path);
    // The pictures phones leave out are still asked for by expectLinks below.
    for (const image of await page.locator('img:visible').all()) {
      await image.scrollIntoViewIfNeeded();
      await expect.poll(() => image.evaluate((el) => el.complete && el.naturalWidth)).toBeTruthy();
    }
    await expectLinks(page, request);
    const pages = await page
      .locator('a[href^="/"]')
      .evaluateAll((links) => links.map((a) => a.getAttribute('href').split('#')[0]));
    for (const next of pages)
      if (next && !next.includes('.') && !seen.includes(next)) seen.push(next);
  }
  expect(seen.length).toBe(12);
});

test('an unknown address is a real 404 with a way home', async ({ page }) => {
  const response = await page.goto('/projects/no-such-project');
  expect(response.status()).toBe(404);
  await page.getByRole('link', { name: 'Back to my portfolio' }).click();
  await expect(page).toHaveURL('/');
});
