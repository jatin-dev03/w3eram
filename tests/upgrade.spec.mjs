import { test, expect } from '@playwright/test';
import { load } from 'cheerio';
import { chromeOptions, installNetworkGuards } from '../scripts/audit-support.mjs';

const baseURL = process.env.TARGET_URL || 'http://localhost:3101';
test.use({ baseURL, launchOptions: chromeOptions(), serviceWorkers: 'block' });
test.setTimeout(120000);
test.beforeEach(async ({ context }) => installNetworkGuards(context));

for (const route of ['/blog/', '/news/', '/sem/services/', '/meet-our-team/', '/contact-us/']) {
  test(`upgraded route renders and hydrates: ${route}`, async ({ page }) => {
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    const response = await page.goto(route, { waitUntil: 'networkidle' });
    expect(response.status()).toBe(200);
    await expect(page.locator('h1').first()).toBeVisible();
    expect(await page.title()).not.toBe('');
    expect(errors).toEqual([]);
  });
}

for (const [listing, pattern] of [
  ['/blog/', /^\/blog\/[^/]+\/[^/]+\/?$/],
  ['/authors/', /^\/authors\/[^/]+\/?$/],
  ['/case-studies/', /^\/case-studies\/[^/]+\/?$/],
  ['/seo-by-industry/', /^\/seo-by-industry\/[^/]+(?:\/[^/]+)?\/?$/],
]) {
  test(`dynamic parameters resolve for a link from ${listing}`, async ({ request, page }) => {
    const response = await request.get(listing);
    expect(response.status()).toBe(200);
    const $ = load(await response.text());
    const paths = $('a[href]').map((_, a) => new URL($(a).attr('href'), baseURL).pathname).get();
    let path = paths.find((href) => pattern.test(href) && !/\/(feed|page)\//.test(href));
    if (!path) {
      await page.goto(listing, { waitUntil: 'networkidle' });
      // Industry links are revealed by hovering a CMS-backed image card.
      if (listing === '/seo-by-industry/') {
        await page.locator('[class*="h-[319px]"]').first().hover();
        await expect(page.locator('a[href^="/seo-by-industry/"]').first()).toBeVisible();
      }
      const clientPaths = await page.locator('a[href]').evaluateAll((links) => links.map((link) => new URL(link.href).pathname));
      path = clientPaths.find((href) => pattern.test(href));
    }
    expect(path, `A real detail link exists in ${listing}`).toBeTruthy();
    const detail = await request.get(path, { timeout: 60000 });
    expect(detail.status(), path).toBe(200);
    const html = load(await detail.text());
    expect(html('title').text().trim(), path).not.toBe('');
    expect(html('h1').text().trim(), path).not.toBe('');
  });
}

test('proxy redirects preserve query strings and image optimization accepts the banner quality', async ({ request }) => {
  const redirect = await request.get('/web-stories/?source=upgrade-check', { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  const location = new URL(redirect.headers().location, baseURL);
  expect(location.pathname).toBe('/blog/');
  expect(location.searchParams.get('source')).toBe('upgrade-check');

  const image = await request.get('/_next/image?url=%2Fimages%2Fhome-video-poster.webp&w=640&q=85');
  expect(image.status()).toBe(200);
  expect(image.headers()['content-type']).toMatch(/^image\//);
  const icon = await request.get('/_next/image', {
    params: { url: '/homePageIcons/Innovation%20%26%20Creativity.png', w: 64, q: 75 },
  });
  expect(icon.status()).toBe(200);
});

test('client route unwraps promised params without sending a real unsubscribe request', async ({ page }) => {
  const calls = [];
  await page.route('**/api/unsubscribe/**', async (route) => {
    calls.push(new URL(route.request().url()).pathname);
    await route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ message: 'Mock unsubscribe completed' }) });
  });
  await page.goto('/newsletter/unsubscribe/upgrade-test%40example.test/mock-token/');
  await expect(page.getByText('Mock unsubscribe completed').first()).toBeVisible();
  expect(calls.map(decodeURIComponent)).toEqual(['/api/unsubscribe/upgrade-test@example.test/mock-token/']);
});

test('homepage has responsive layout and captures review screenshots', async ({ page }, testInfo) => {
  for (const [name, width, height] of [['desktop', 1440, 1000], ['mobile', 390, 844]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('.banner')).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width + 1);
    await page.screenshot({ path: testInfo.outputPath(`${name}.png`), fullPage: false });
  }
});
