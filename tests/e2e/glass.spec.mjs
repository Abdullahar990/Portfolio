import { expect, test } from '@playwright/test';
import {
  WIDTHS,
  expectBlur,
  expectGlassContrast,
  expectLayout,
  expectScrollbars,
  withoutBackdropFilter,
} from '../checks.mjs';
import { PAGES, moves } from './pages.mjs';

const MAIN = 'nav[aria-label="Main navigation"]';

test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

test('text on the bars keeps its contrast over black, white and busy backdrops', async ({
  page,
}) => {
  await page.goto('/');
  await expectGlassContrast(page, MAIN);
  for (const path of ['/projects/check-inn', '/notebooks']) {
    await page.goto(path);
    await expectGlassContrast(page, '.case-topbar');
  }
});

test('text on the picture labels keeps its contrast', async ({ page }) => {
  await page.goto('/');
  await page.locator('.portrait figcaption').scrollIntoViewIfNeeded();
  await expectGlassContrast(page, '.portrait figcaption');
});

test('text on the Pause button keeps its contrast', async ({ page, viewport, browserName }) => {
  test.skip(viewport.width < 600, 'phones get the still drawing');
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  test.skip(!(await moves(page, browserName)), 'no 3D graphics here');
  await page.getByRole('button', { name: 'Pause sculpture animation' }).click();
  await expectGlassContrast(page, '.visual-pause');
});

test('menu: contrast, keyboard, outside click and resize', async ({ page, viewport }) => {
  test.skip(viewport.width >= 800, 'the menu is for narrow windows');
  await page.goto('/');
  const toggle = page.getByRole('button', { name: /navigation menu/ });
  const menu = page.locator('#mobile-navigation');
  const links = menu.getByRole('link');

  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(links.first()).toBeFocused();
  // A sibling of the bar, not glass inside glass.
  await expect(page.locator('.glass .glass')).toHaveCount(0);
  await expectGlassContrast(page, '#mobile-navigation');
  await links.first().focus();
  await page.keyboard.press('Shift+Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(links.last()).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(toggle).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();

  await toggle.click();
  await page.mouse.click(20, viewport.height - 20);
  await expect(menu).toBeHidden();

  await toggle.click();
  await page.setViewportSize({ width: 900, height: 800 });
  await expect(menu).toHaveCount(0);
});

test('the lens is on the bar in Chromium only', async ({ page, browserName }) => {
  await page.goto('/');
  const filter = () => page.locator(MAIN).evaluate((el) => el.style.backdropFilter);
  if (browserName === 'chromium') await expect.poll(filter).toContain('url(');
  else expect(await filter()).toBe('');
});

const solid = (page) =>
  page.locator(MAIN).evaluate((el) => {
    const s = getComputedStyle(el);
    return (s.backdropFilter || s.webkitBackdropFilter) === 'none';
  });

test('more contrast: a solid bar', async ({ page }) => {
  await page.emulateMedia({ contrast: 'more' });
  await page.goto('/');
  expect(await solid(page)).toBe(true);
  await expectLayout(page);
});

test('reduced transparency: a solid bar and no lens', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'only Chromium can emulate this preference');
  const cdp = await page.context().newCDPSession(page);
  await cdp.send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
  });
  await page.goto('/');
  expect(await solid(page)).toBe(true);
  await expect(page.locator('body > svg filter')).toHaveCount(0);
});

test('no backdrop-filter: a solid bar that still reads', async ({ page }) => {
  await withoutBackdropFilter(page);
  await page.goto('/');
  await expectGlassContrast(page, MAIN);
});

// The site has one theme: a dark colour scheme must not change that.
for (const colorScheme of ['light', 'dark']) {
  test(`the glass still blurs when the lens cannot draw (${colorScheme})`, async ({
    page,
    viewport,
    browserName,
  }) => {
    await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
    await page.goto('/');
    await expectBlur(page, MAIN);
    await page.locator('.portrait figcaption').scrollIntoViewIfNeeded();
    await expectBlur(page, '.portrait figcaption');
    if (viewport.width < 800) {
      await page.getByRole('button', { name: 'Open navigation menu' }).click();
      await expectBlur(page, '#mobile-navigation');
    }
    for (const path of ['/projects/check-inn', '/notebooks']) {
      await page.goto(path);
      await expectBlur(page, '.case-topbar');
    }
    if (viewport.width >= 600 && (await moves(page, browserName))) {
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto('/');
      await page.getByRole('button', { name: 'Pause sculpture animation' }).click();
      await expectBlur(page, '.visual-pause');
    }
  });
}

test('no page or menu shows a raw scrollbar', async ({ page, viewport }) => {
  for (const path of Object.values(PAGES)) {
    await page.goto(path);
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: width < 700 ? 844 : 900 });
      await expectScrollbars(page);
    }
  }
  if (viewport.width >= 800) return;
  await page.setViewportSize({ width: 700, height: 360 }); // a phone on its side
  await page.goto('/');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expectScrollbars(page);
});
