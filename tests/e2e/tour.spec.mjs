// Pictures of every page and state, to be looked at. Run: TOUR=<folder> npx playwright test tour --project=chromium-1440
import { test } from '@playwright/test';
import { WIDTHS } from '../checks.mjs';
import { PAGES } from './pages.mjs';

const OUT = process.env.TOUR;
const HEIGHTS = [640, 844, 1024, 768, 900, 1080];
const SLUGS = ['guardiansense', 'vehicle-counter', 'check-inn', 'spare-parts', 'health-appointments'];
SLUGS.push('disease-prediction', 'forest-segmentation', 'license-plate', 'campus-polls', 'face-mask');
const ROUTES = { ...PAGES, ...Object.fromEntries(SLUGS.map((s) => [s, `/projects/${s}`])) };

test.use({ launchOptions: { ignoreDefaultArgs: ['--hide-scrollbars'] } });
test.beforeEach(({ page }) => page.emulateMedia({ reducedMotion: 'reduce' }));

const shot = (page, name, width, fullPage = false) =>
  page.screenshot({ path: `${OUT}/${name}__${width}-light.png`, fullPage, animations: 'disabled' });

// Lazy pictures and fonts have to be in before the whole page is taken.
const loaded = (page) =>
  page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 500) {
      scrollTo({ top: y, behavior: 'instant' });
      await new Promise((done) => setTimeout(done, 30));
    }
    for (const i of document.images) i.loading = 'eager';
    await Promise.all([...document.images].map((i) => i.decode().catch(() => {})));
    await document.fonts.ready;
    scrollTo({ top: 0, behavior: 'instant' });
  });

for (const [name, path] of Object.entries(ROUTES)) {
  test(`tour ${name}`, async ({ page }) => {
    test.setTimeout(180_000);
    for (const [i, width] of WIDTHS.entries()) {
      await page.setViewportSize({ width, height: HEIGHTS[i] });
      await page.goto(path);
      await loaded(page);
      await shot(page, name, width, true);
      await page.evaluate(() => scrollTo({ top: 600, behavior: 'instant' }));
      await shot(page, `${name}--under-bar`, width);
    }
  });
}

test('tour menu and keyboard focus', async ({ page }) => {
  for (const [i, width] of WIDTHS.entries()) {
    await page.setViewportSize({ width, height: HEIGHTS[i] });
    await page.goto('/');
    await loaded(page);
    if (width < 800) {
      await page.getByRole('button', { name: 'Open navigation menu' }).click();
      await shot(page, 'menu', width);
      await page.keyboard.press('Escape');
    }
    for (const [name, selector] of Object.entries({
      'focus-skip': 'a[href="#main-content"], .skip-link',
      'focus-live': '.project-actions a',
      'focus-row': '.project-row a',
      'focus-contact': '#contact a',
    })) {
      const target = page.locator(selector).first();
      if (!(await target.count())) continue;
      await page.keyboard.press('Tab');
      await target.focus();
      await shot(page, name, width);
    }
  }
});
