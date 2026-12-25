import { expect, test } from '@playwright/test';
import { WIDTHS, expectAccessible, expectLayout, expectTouchTargets, watch } from '../checks.mjs';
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

// The text itself is measured: a long word can spill out of its column while the boxes stay apart.
test('the facts of the lead projects never overlap or leave their card', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    const bad = await page.evaluate(() =>
      [...document.querySelectorAll('.featured-project-copy')].flatMap((card) => {
        const box = card.getBoundingClientRect();
        const texts = [...card.querySelectorAll('.project-metrics :is(dt, dd)')].map((el) => {
          const range = document.createRange();
          range.selectNodeContents(el);
          return [el.textContent, [...range.getClientRects()]];
        });
        const hit = (a, b) =>
          a.left < b.right - 1 &&
          b.left < a.right - 1 &&
          a.top < b.bottom - 1 &&
          b.top < a.bottom - 1;
        return texts.flatMap(([name, rects], i) => [
          ...(rects.some((r) => r.left < box.left || r.right > box.right)
            ? [`${name} leaves`]
            : []),
          ...texts
            .slice(i + 1)
            .filter(([, others]) => rects.some((a) => others.some((b) => hit(a, b))))
            .map(([other]) => `${name} overlaps ${other}`),
        ]);
      }),
    );
    expect(bad, `at ${width}px`).toEqual([]);
  }
});

test('a jump to a section leaves air under the bar', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const id of ['projects', 'about', 'work']) {
    await page.goto(`/#${id}`);
    const bar = await page.locator('[data-refract]').boundingBox();
    const label = await page.locator(`#${id} .eyebrow`).first().boundingBox();
    expect(label.y - (bar.y + bar.height), id).toBeGreaterThanOrEqual(24);
  }
});

const SLUGS = [
  'guardiansense',
  'vehicle-counter',
  'check-inn',
  'spare-parts',
  'health-appointments',
  'disease-prediction',
  'forest-segmentation',
  'license-plate',
  'campus-polls',
  'face-mask',
];

test.describe('case study head', () => {
  test.skip(({ viewport }) => viewport.width < 700, 'sets its own widths');
  for (const slug of SLUGS) {
    test(`${slug}: every step has its icon and the scores stand on one line`, async ({ page }) => {
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(`/projects/${slug}`);
        const steps = page.locator('.project-cover-flow > div');
        await expect(steps).toHaveCount(3);
        for (const step of await steps.all()) await expect(step.locator('svg')).toHaveCount(1);
        const rows = await page.locator('.case-facts dd').evaluateAll((all) => {
          const tops = {};
          for (const dd of all) {
            const row = Math.round(dd.parentElement.getBoundingClientRect().top);
            (tops[row] ??= new Set()).add(Math.round(dd.getBoundingClientRect().top));
          }
          return Object.values(tops).map((t) => [...t]);
        });
        for (const row of rows) expect(row, `score tops at ${width}px`).toHaveLength(1);
      }
    });
  }
});

test.describe('narrow phones and card rows', () => {
  test.skip(({ viewport }) => viewport.width < 700, 'sets its own widths');

  test('the case study bar and title fit a 320px screen', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    for (const slug of SLUGS) {
      await page.goto(`/projects/${slug}`);
      await page.evaluate(() => document.fonts.ready);
      const bar = await page.locator('.case-topbar').boundingBox();
      const mark = await page.locator('.case-topbar .wordmark').boundingBox();
      expect(mark.y, `${slug}: wordmark inside the bar`).toBeGreaterThanOrEqual(bar.y);
      expect(mark.y + mark.height).toBeLessThanOrEqual(bar.y + bar.height);
      const alone = await page.locator('.case-intro h1').evaluate((h1) => {
        const last = document.createRange();
        const text = h1.firstChild;
        last.setStart(text, text.length - 1);
        last.setEnd(text, text.length);
        const dot = h1.querySelector('span').getBoundingClientRect();
        return dot.top - last.getBoundingClientRect().top > 5;
      });
      expect(alone, `${slug}: the full stop stays with its word`).toBe(false);
    }
  });

  test('the values of a lead project start on one line', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    for (const width of WIDTHS.filter((w) => w >= 600)) {
      await page.setViewportSize({ width, height: 900 });
      for (const list of await page.locator('.featured-project .project-metrics').all()) {
        const tops = await list
          .locator('dd')
          .evaluateAll((all) => all.map((dd) => Math.round(dd.getBoundingClientRect().top)));
        expect(new Set(tops).size, `value tops ${tops} at ${width}px`).toBe(1);
      }
    }
  });
});

test('notebook links of a row stand on one line; experience text lines up with its tags', async ({ page, viewport }) => {
  test.skip(viewport.width < 700, 'phones have one column');
  await page.goto('/notebooks');
  const rows = await page.locator('.case-decisions').evaluateAll((all) =>
    all.map((group) => {
      const tops = {};
      for (const card of group.querySelectorAll('article')) (tops[Math.round(card.getBoundingClientRect().top)] ??= new Set()).add(Math.round([...card.querySelectorAll('.text-link')].at(-1).getBoundingClientRect().bottom));
      return Object.values(tops).map((bottoms) => bottoms.size);
    }),
  );
  expect(rows.flat().every((n) => n === 1), JSON.stringify(rows)).toBe(true);
  await page.goto('/');
  const [li, tags] = await page.locator('.experience-description').first().evaluate((el) => [el.querySelector('li'), el.querySelector('.project-stack') ?? el.lastElementChild].map((e) => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().left; }));
  expect(Math.abs(li - tags)).toBeLessThanOrEqual(1);
});

test('buttons keep a readable text size at every width', async ({ page, viewport }) => {
  test.skip(viewport.width < 700, 'sets its own widths');
  await page.goto('/');
  for (const width of WIDTHS) {
    await page.setViewportSize({ width, height: 900 });
    const sizes = await page.locator('.button').evaluateAll((all) => all.map((b) => parseFloat(getComputedStyle(b).fontSize)));
    expect(Math.min(...sizes), `${width}px`).toBeGreaterThanOrEqual(14);
  }
});
