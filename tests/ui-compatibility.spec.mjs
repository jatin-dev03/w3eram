import { test, expect } from '@playwright/test';
import { chromeOptions, installNetworkGuards } from '../scripts/audit-support.mjs';

const baseline = process.env.BASELINE_URL || 'http://localhost:3100';
const target = process.env.TARGET_URL || 'http://localhost:3101';
test.use({ launchOptions: chromeOptions(), reducedMotion: 'reduce', serviceWorkers: 'block' });
test.setTimeout(120000);
test.beforeEach(async ({ context }) => {
  await installNetworkGuards(context);
  await context.addInitScript(() => {
    Math.random = () => 0.42;
    // Use the existing visibility guard to hold carousels at their initial
    // slide. Autoplay/visibility behavior has separate functional coverage.
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
  });
});

// Compare visible typography and boxes against the original production build.
// Media/assets and functional menu/form tests are covered separately.
const routes = process.env.UI_ROUTES?.split(',') || ['/', '/about-us/', '/meet-our-team/', '/contact-us/', '/blog/', '/sem/services/'];
const widths = process.env.UI_WIDTHS?.split(',').map(Number) || [390, 768, 1440, 1920];
for (const route of routes) {
  for (const width of widths) {
    test(`original typography and layout: ${route} at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 1000 });
      const snapshots = [];
      for (const origin of [baseline, target]) {
        await page.goto(new URL(route, origin).href, { waitUntil: 'networkidle' });
        await page.evaluate(() => document.fonts.ready);
        // Compare fully loaded content, not different lazy-image placeholders.
        await page.evaluate(async () => {
          const images = [...document.images];
          images.forEach(image => { image.loading = 'eager'; });
          await Promise.all(images.map(image => image.decode().catch(() => {})));
        });
        await page.addStyleTag({ content: '* { animation-duration: 0s !important; transition-duration: 0s !important; }' });
        // Framer Motion entrance effects use JavaScript, not CSS durations.
        await page.waitForTimeout(1000);
        snapshots.push(await page.evaluate(() => {
          const counts = {};
          return [...document.querySelectorAll('h1,h2,h3,h4,p,input,textarea')]
            .filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden' && !el.closest('.flip-card'))
            .map(el => {
              const text = (el.tagName === 'INPUT' ? el.placeholder : el.textContent).replace(/\s+/g, ' ').trim();
              const id = `${el.tagName}:${text}`;
              const key = `${id}:${counts[id] = (counts[id] || 0) + 1}`;
              const style = getComputedStyle(el), rect = el.getBoundingClientRect();
              return { key, style: Object.fromEntries(['fontSize','fontWeight','lineHeight','textAlign','padding'].map(k => [k, style[k]])), rect: { x: rect.x, y: rect.y, width: rect.width, height: rect.height } };
            });
        }));
      }
      const before = new Map(snapshots[0].map(el => [el.key, el]));
      // Every original heading/paragraph/input must still exist.
      expect(snapshots[1].map(el => el.key).sort()).toEqual([...before.keys()].sort());
      for (const after of snapshots[1]) {
        const original = before.get(after.key);
        expect(after.style, after.key).toEqual(original.style);
        for (const property of ['x','y','width','height']) {
          expect(Math.abs(after.rect[property] - original.rect[property]), `${after.key}: ${property}`).toBeLessThanOrEqual(1);
        }
      }
    });
  }
}
