// Takes the project pictures from the live demos: node scripts/shots.mjs [slug ...]
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';

// A step clicks the first match if there is one, so it also works on an older design of a demo.
const apps = [
  {
    slug: 'vehicle-counter',
    url: 'https://abdullah-vehicle-counter.vercel.app',
    steps: [{ click: 'button:has-text("sample")' }, { text: 'Done: ' }],
  },
  {
    slug: 'check-inn',
    url: 'https://abdullah-check-inn.vercel.app',
    // At the top, a thin strip of the next section would show under the photo.
    steps: [{ scroll: 150 }],
  },
  {
    slug: 'guardiansense',
    url: 'https://abdullah-guardiansense-hospital.vercel.app',
    steps: [{ click: 'button:has-text("demo login")' }, { wait: 8000 }],
  },
  { slug: 'health-appointments', url: 'https://abdullah-health-demo.vercel.app', steps: [] },
  {
    slug: 'spare-parts',
    url: 'https://abdullah-spare-parts.vercel.app',
    // Makes one demo account per size, which the app deletes after 24 hours.
    steps: [{ click: 'button:has-text("Start demo")' }, { wait: 8000 }],
  },
  {
    slug: 'disease-prediction',
    url: 'https://abdullah-disease-demo.vercel.app',
    steps: [{ click: 'button:has-text("Try an example")' }],
  },
  {
    slug: 'campus-polls',
    url: 'https://abdullah-polls.vercel.app',
    steps: [{ click: 'text=Continue as guest' }, { click: '.option >> nth=0' }],
  },
];
const sizes = [
  {
    suffix: '',
    width: 1600,
    height: 1000,
    // A laptop's window at a higher density, so the text stays readable when the picture is shown small.
    context: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1.25 },
  },
  {
    suffix: '-phone',
    width: 780,
    height: 1688,
    context: {
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
  },
];

const only = process.argv.slice(2);
const output = new URL('../public/shots/', import.meta.url);
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome' });
try {
  for (const app of apps.filter(({ slug }) => !only.length || only.includes(slug)))
    for (const size of sizes) {
      const context = await browser.newContext({
        ...size.context,
        colorScheme: 'light',
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      await page.goto(app.url, { waitUntil: 'load', timeout: 90000 });
      await page.waitForTimeout(4000);
      for (const step of app.steps) {
        if (step.text)
          // The model download and the whole clip: the picture should show the result.
          await page
            .getByText(step.text)
            .first()
            .waitFor({ timeout: 240000 })
            .catch(() => console.warn(`${app.slug}: "${step.text}" never appeared`));
        else if (step.scroll)
          await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), step.scroll);
        else if (step.wait) await page.waitForTimeout(step.wait);
        else if (await page.locator(step.click).first().isVisible()) {
          await page.locator(step.click).first().click();
          await page.waitForTimeout(2500);
        }
      }
      await page.evaluate(() => document.fonts.ready);
      const file = new URL(`${app.slug}${size.suffix}.webp`, output).pathname;
      const info = await sharp(await page.screenshot())
        .webp({ quality: 82 })
        .toFile(file);
      assert.deepEqual([info.width, info.height], [size.width, size.height], file);
      console.log(`${app.slug}${size.suffix}: ${Math.round(info.size / 1024)} KB`);
      await context.close();
    }
} finally {
  await browser.close();
}
