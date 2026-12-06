import { test, expect } from '@playwright/test';
import { load } from 'cheerio';
import { readFile } from 'node:fs/promises';
import { BASE_URL as cmsBaseURL } from '../src/util/api.js';
import { bannerVideoPattern, chromeOptions, compareSeo, employeeSelector, extractSeo, installNetworkGuards } from '../scripts/audit-support.mjs';

const baseURL = process.env.TARGET_URL || 'http://localhost:3101';
const bannerPosterPath = '/images/home-video-poster.webp';
test.use({ baseURL, launchOptions: chromeOptions(), serviceWorkers: 'block', viewport: { width: 1440, height: 1000 } });
test.setTimeout(120000);

test.beforeEach(async ({ context }) => {
  await installNetworkGuards(context);
});

async function openHome(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded', timeout: 90000 });
  await expect(page.locator(employeeSelector).first()).toBeAttached({ timeout: 30000 });
}

async function transformOf(carousel) {
  return carousel.locator(':scope > div').first().evaluate((element) => getComputedStyle(element).transform);
}

async function expectCarouselMoves(page, carousel, timeout = 7000) {
  const start = await transformOf(carousel);
  await expect.poll(() => transformOf(carousel), { timeout, intervals: [250, 500] }).not.toBe(start);
}

async function expectCarouselStopped(page, carousel, waitMs = 4500) {
  // Allow an in-flight Embla transition to settle before checking its timer.
  await page.waitForTimeout(1000);
  const offset = () => carousel.locator(':scope > div').first().evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41);
  const start = await offset();
  for (let elapsed = 0; elapsed < waitMs; elapsed += 500) {
    await page.waitForTimeout(500);
    // Embla rounds the tail of an already-running transition by fractions of a
    // pixel. Detect a new slide while allowing that harmless final settling.
    expect(Math.abs(await offset() - start)).toBeLessThanOrEqual(2);
  }
}

test('SEO metadata, employee names and content exist before JavaScript', async ({ request, page }) => {
  const response = await request.get(baseURL);
  expect(response.status()).toBe(200);
  const html = await response.text();
  const seo = extractSeo(html, baseURL);
  expect(seo.title.length).toBeGreaterThan(10);
  expect(seo.metadata.some((meta) => meta.rel === 'canonical')).toBeTruthy();
  expect(seo.headings.some((heading) => heading.level === 'h1' && heading.text)).toBeTruthy();
  expect(seo.employees.length).toBeGreaterThan(0);
  expect(seo.schemas.every((schema) => schema.valid)).toBeTruthy();
  expect(seo.schemas.length).toBeGreaterThan(0);
  expect(seo.bodyText).toContain('Frequently Asked Questions');
  const $ = load(html);
  const serverStyles = $('style[data-home-antd-styles]').text();
  expect(serverStyles, 'Homepage controls have Ant Design styles before hydration').toContain('.ant-select');
  expect(serverStyles).toContain('.ant-input');
  const scripts = $('script[src]').map((_, script) => $(script).attr('src')).get();
  expect(scripts.filter((src) => /\/app\/\(service\)\/(?:%5B|\[)\.\.\.id(?:%5D|\])\/page-/i.test(src)),
    'Homepage does not request the unrelated service entry through shared references').toEqual([]);
  if (process.platform === 'win32') {
    const nextPackage = JSON.parse(await readFile(new URL('../node_modules/next/package.json', import.meta.url), 'utf8'));
    if (nextPackage.version.startsWith('14.') || nextPackage.version === '16.4.0') {
      const preloads = $('link[rel="preload"][as="font"]').toArray().map((font) => ({
        href: $(font).attr('href'), crossOrigin: $(font).attr('crossorigin') !== undefined,
      }));
      // Streaming Next responses may emit resource hints in the HTTP Link
      // header instead of repeating them as HTML link elements.
      for (const [, href, parameters] of (response.headers().link || '').matchAll(/<([^>]+)>([\s\S]*?)(?=,\s*<|$)/g)) {
        if (/;\s*rel\s*=\s*(?:"preload"|preload)(?:\s*;|\s*$)/i.test(parameters) &&
            /;\s*as\s*=\s*(?:"font"|font)(?:\s*;|\s*$)/i.test(parameters)) {
          preloads.push({ href, crossOrigin: /;\s*crossorigin(?:\s*=|\s*;|\s*$)/i.test(parameters) });
        }
      }
      expect(preloads.length, 'Windows production response retains next/font preloads').toBeGreaterThan(0);
      for (const font of new Map(preloads.map((font) => [font.href, font])).values()) {
        const url = new URL(font.href, baseURL);
        expect(url.pathname).toMatch(/\/_next\/static\/media\/[^/]+\.(woff2?|eot|ttf|otf)$/);
        expect(font.crossOrigin).toBe(true);
        expect((await request.get(url.href)).status(), 'Preloaded font exists in the production build').toBe(200);
      }
    }
  }
  await openHome(page);
  await expect(page.locator(employeeSelector)).toHaveCount(seo.employees.length);
  expect(await page.locator(employeeSelector).evaluateAll((images) => images.map((image) => image.alt))).toEqual(seo.employees);
});

test('GTM and explicit GA4 each initialize once with retained tracking settings', async ({ page }) => {
  await page.addInitScript(() => {
    window.dataLayer = [{ event: 'audit_existing_event' }];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.__auditTrackingQueue = window.dataLayer;
    window.__auditTrackingFunction = window.gtag;
  });
  const trackingRequests = [];
  page.on('request', (request) => {
    if (request.url().includes('googletagmanager.com')) trackingRequests.push(request.url());
  });
  await openHome(page);
  await expect.poll(() => trackingRequests.filter((url) => url.includes('/gtm.js?id=GTM-WJW2WL3')).length).toBe(1);
  await expect.poll(() => trackingRequests.filter((url) => url.includes('/gtag/js?id=G-SQ89MG760K')).length).toBe(1);
  const tracking = await page.evaluate(() => ({
    callableGtag: typeof window.gtag === 'function',
    sameQueue: window.dataLayer === window.__auditTrackingQueue,
    sameFunction: window.gtag === window.__auditTrackingFunction,
    gtmBeforeGa4: window.dataLayer.findIndex((entry) => entry?.event === 'gtm.js') <
      window.dataLayer.findIndex((entry) => entry?.[0] === 'config'),
    starts: window.dataLayer.filter((entry) => entry?.event === 'gtm.js' && typeof entry['gtm.start'] === 'number').length,
    commands: window.dataLayer.filter((entry) => typeof entry?.length === 'number').map((entry) => Array.from(entry)),
  }));
  expect(tracking.callableGtag).toBe(true);
  expect(tracking.sameQueue).toBe(true);
  expect(tracking.sameFunction).toBe(true);
  expect(tracking.gtmBeforeGa4).toBe(true);
  expect(tracking.starts).toBe(1);
  expect(tracking.commands).toContainEqual(['set', 'linker', { domains: ['www.w3era.com'] }]);
  expect(tracking.commands).toContainEqual(['set', 'developer_id.dZTNiMT', true]);
  expect(tracking.commands.filter((command) => command[0] === 'config')).toEqual([['config', 'G-SQ89MG760K']]);
  expect(tracking.commands.filter((command) => command[0] === 'js')).toHaveLength(1);
  expect(tracking.commands.filter((command) => command[0] === 'set' && command[1] === 'linker')).toHaveLength(1);
  // React 19 hoists external scripts; Next's data-nscript/id attributes are not
  // stable across framework versions. Verify the loaded tags and initialization.
  await expect(page.locator('script#gtm')).toHaveCount(1);
  await expect(page.locator('script[src*="/gtm.js?id=GTM-WJW2WL3"]')).toHaveCount(1);
  await expect(page.locator('script[src*="/gtag/js?id=G-SQ89MG760K"]')).toHaveCount(1);
  await expect.poll(() => page.evaluate(() => typeof window.fbq)).toBe('function');
  expect(await page.locator('#facebook-pixel').textContent()).toContain("fbq('init', '143457775519591')");
  // Root-layout analytics must survive client navigation without a second
  // application bootstrap. External tag responses remain stubbed in this test.
  await page.locator('.banner a[href="/get-a-free-quote"], .banner a[href="/get-a-free-quote/"]').click({ timeout: 15000 });
  await expect(page).toHaveURL(/\/get-a-free-quote\/?$/);
  const afterNavigation = await page.evaluate(() => ({
    sameQueue: window.dataLayer === window.__auditTrackingQueue,
    configs: window.dataLayer.filter((entry) => entry?.[0] === 'config').map((entry) => Array.from(entry)),
    starts: window.dataLayer.filter((entry) => entry?.event === 'gtm.js').length,
    existing: window.dataLayer.filter((entry) => entry?.event === 'audit_existing_event').length,
  }));
  expect(afterNavigation).toEqual({ sameQueue: true, configs: [['config', 'G-SQ89MG760K']], starts: 1, existing: 1 });
  expect(trackingRequests.filter((url) => url.includes('/gtm.js?id=GTM-WJW2WL3'))).toHaveLength(1);
  expect(trackingRequests.filter((url) => url.includes('/gtag/js?id=G-SQ89MG760K'))).toHaveLength(1);
});

test('external links update by subtree and href without rescanning the document', async ({ page }) => {
  await openHome(page);
  await page.waitForTimeout(1000);
  await page.evaluate(() => {
    const original = document.querySelectorAll.bind(document);
    window.__wholeDocumentLinkScans = 0;
    document.querySelectorAll = (selector) => {
      if (selector === 'a[href]') window.__wholeDocumentLinkScans += 1;
      return original(selector);
    };
    const container = document.createElement('div');
    container.id = 'link-regression-fixture';
    container.innerHTML = '<section><div><a id="audit-external" href="https://example.net/resource" rel="sponsored noopener">external</a></div></section><a id="audit-internal" href="/contact-us">internal</a><a id="audit-excluded" href="https://docs.w3era.com/page">excluded</a><a id="audit-mail" href="mailto:audit@example.test">mail</a><a id="audit-tel" href="tel:+10000000000">phone</a><a id="audit-hash" href="#audit-section">anchor</a><a id="audit-invalid" href="http://[">invalid</a>';
    document.body.append(container);
    const direct = document.createElement('a');
    direct.id = 'audit-direct';
    direct.href = 'https://example.org/direct';
    container.append(direct);
  });
  await expect(page.locator('#audit-external')).toHaveAttribute('rel', /nofollow/);
  await expect(page.locator('#audit-external')).toHaveAttribute('rel', /noreferrer/);
  await expect(page.locator('#audit-external')).toHaveAttribute('rel', /sponsored/);
  await expect(page.locator('#audit-external')).toHaveAttribute('rel', /noopener/);
  await expect(page.locator('#audit-direct')).toHaveAttribute('rel', /nofollow/);
  for (const id of ['internal', 'excluded', 'mail', 'tel', 'hash', 'invalid']) {
    expect(await page.locator(`#audit-${id}`).getAttribute('rel')).toBeNull();
  }
  await page.locator('#audit-internal').evaluate((anchor) => { anchor.href = 'https://example.net/changed'; });
  await expect(page.locator('#audit-internal')).toHaveAttribute('rel', /nofollow/);
  expect(await page.evaluate(() => window.__wholeDocumentLinkScans)).toBe(0);
});

test('mobile skips banner video and poster, preserves menu and form typing, and adapts to desktop', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  const videoRequests = [];
  const posterRequests = [];
  const submissions = [];
  page.on('request', (request) => {
    if (bannerVideoPattern.test(request.url())) videoRequests.push(request.url());
    if (request.url().includes('home-video-poster.webp')) posterRequests.push(request.url());
    if (!['GET', 'HEAD', 'OPTIONS'].includes(request.method())) submissions.push(request.url());
  });
  await openHome(page);
  await page.waitForTimeout(2000);
  expect(videoRequests).toEqual([]);
  expect(posterRequests).toEqual([]);
  const video = page.locator('.banner video');
  const banner = page.locator('.banner');
  await expect(video).toHaveCount(1);
  expect(await video.evaluate((element) => element.currentSrc)).toBe('');
  expect(await video.getAttribute('poster')).toBeNull();
  await expect(banner).toHaveCSS('background-image', 'none');
  await page.getByRole('button', { name: 'Open mobile menu' }).click();
  const menu = page.getByRole('dialog');
  await expect(menu).toBeVisible();
  await expect(menu.locator('a').first()).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  const websiteInput = page.getByPlaceholder('Website URL', { exact: true });
  await websiteInput.fill('https://example.test');
  await expect(websiteInput).toHaveValue('https://example.test');
  expect(submissions).toEqual([]);
  await page.evaluate(() => scrollTo(0, 0));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect.poll(() => videoRequests.length, { timeout: 15000 }).toBeGreaterThan(0);
  await expect.poll(() => posterRequests.length, { timeout: 15000 }).toBeGreaterThan(0);
  await expect.poll(() => video.evaluate((element) => element.currentSrc), { timeout: 15000 }).toMatch(bannerVideoPattern);
  const expectDesktopPoster = async () => {
    await expect(video).toHaveAttribute('poster', bannerPosterPath);
    await expect(banner).toHaveCSS('background-image', `url("${new URL(bannerPosterPath, baseURL).href}")`);
    await expect(banner).toHaveCSS('background-size', 'cover');
    await expect(banner).toHaveCSS('background-position', '50% 50%');
    await expect(video).toHaveCSS('object-fit', 'cover');
    await expect(video).toHaveCSS('visibility', 'visible');
    await expect(video).toBeVisible();
  };
  await expectDesktopPoster();
  await page.locator(employeeSelector).first().scrollIntoViewIfNeeded();
  await expect.poll(() => video.evaluate((element) => element.paused)).toBe(true);
  await page.setViewportSize({ width: 390, height: 844 });
  // Chrome can retain historical currentSrc after load() empties the resource.
  await expect.poll(() => video.getAttribute('src')).toBeNull();
  await expect.poll(() => video.evaluate((element) => element.networkState)).toBe(0);
  await expect.poll(() => video.evaluate((element) => element.paused)).toBe(true);
  await expect.poll(() => video.getAttribute('poster')).toBeNull();
  await expect(banner).toHaveCSS('background-image', 'none');
  await expect(video).toBeHidden();
  await page.evaluate(() => scrollTo(0, 0));
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expectDesktopPoster();
  await expect.poll(() => video.getAttribute('src'), { timeout: 15000 }).toMatch(bannerVideoPattern);
});

test('banner poster preserves desktop geometry before application JavaScript without mobile downloads', async ({ page }, testInfo) => {
  test.setTimeout(180000);
  // Keep inline server-stream replacements, but prevent hydration and its
  // media-query effect. Desktop must retain its poster through CSS alone.
  await page.route('**/*', (route) => route.request().resourceType() === 'script'
    ? route.abort('blockedbyclient') : route.fallback());
  let mediaRequests = [];
  page.on('request', (request) => {
    if (bannerVideoPattern.test(request.url()) || request.url().includes('home-video-poster.webp')) {
      mediaRequests.push(request.url());
    }
  });
  for (const width of [390, 639, 640, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    const measurements = [];
    const posterCrops = [];
    for (const [kind, url] of [['baseline', process.env.BASELINE_URL || 'http://localhost:3100'], ['target', baseURL]]) {
      mediaRequests = [];
      const posterResponse = width >= 640 ? page.waitForResponse((response) =>
        response.url() === new URL(bannerPosterPath, url).href, { timeout: 30000 }) : null;
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      const video = page.locator('.banner video');
      const banner = page.locator('.banner');
      await expect(video).toBeAttached({ timeout: 30000 });
      await expect(video).toHaveCSS('display', width < 640 ? 'none' : 'block');
      await page.evaluate(() => document.fonts.ready.then(() => true));
      expect(await video.getAttribute('src')).toBeNull();
      measurements.push(await video.evaluate((element) => {
        const videoBox = element.getBoundingClientRect();
        const bannerBox = element.closest('.banner').getBoundingClientRect();
        return {
          videoWidth: videoBox.width, videoHeight: videoBox.height,
          bannerWidth: bannerBox.width, bannerHeight: bannerBox.height,
        };
      }));
      // Older baselines used a native poster; current Webpack baselines
      // already use the CSS poster that must also survive Turbopack.
      if (kind === 'baseline' && await video.getAttribute('poster') !== null) {
        await expect(video).toHaveAttribute('poster', bannerPosterPath);
      } else {
        expect(await video.getAttribute('poster'), 'Native poster is assigned only by the desktop effect').toBeNull();
        if (width < 640) {
          await expect(banner).toHaveCSS('background-image', 'none');
          await expect(video).toBeHidden();
          expect(mediaRequests, `No video or poster request at ${width}px before hydration`).toEqual([]);
        } else {
          await expect(banner).toHaveCSS('background-image', `url("${new URL(bannerPosterPath, url).href}")`);
          await expect(banner).toHaveCSS('background-size', 'cover');
          await expect(banner).toHaveCSS('background-position', '50% 50%');
          await expect(banner).toHaveCSS('background-repeat', 'no-repeat');
          await expect(video).toHaveCSS('object-fit', 'cover');
          await expect(video).toHaveCSS('visibility', 'hidden');
          await expect(banner).toBeVisible();
          await expect.poll(() => mediaRequests.some((src) => src.includes('home-video-poster.webp'))).toBe(true);
          expect(mediaRequests.filter((src) => bannerVideoPattern.test(src))).toEqual([]);
        }
      }
      if (posterResponse) {
        const response = await posterResponse;
        expect(response.status()).toBe(200);
        expect(await response.finished()).toBeNull();
        // A CSS URL and a successful download do not prove the poster was
        // painted: an empty native video surface can cover that background.
        await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const clip = await video.evaluate((element) => {
          const rect = element.getBoundingClientRect();
          return { x: rect.x, y: rect.y, width: rect.width, height: Math.min(200, rect.height) };
        });
        expect(clip.width).toBe(width);
        expect(clip.height).toBe(200);
        const crop = await page.screenshot({ clip, animations: 'disabled', scale: 'css' });
        posterCrops.push(crop.toString('base64'));
        await testInfo.attach(`banner-poster-${width}-${kind}`, { body: crop, contentType: 'image/png' });
      }
    }
    expect(measurements[1], `Preserved video and banner dimensions at ${width}px`).toEqual(measurements[0]);
    if (width >= 640) {
      const comparison = await page.evaluate(async ([before, after]) => {
        const pixels = async (base64) => {
          const bytes = Uint8Array.from(atob(base64), (character) => character.charCodeAt(0));
          const bitmap = await createImageBitmap(new Blob([bytes], { type: 'image/png' }));
          const canvas = document.createElement('canvas');
          canvas.width = bitmap.width;
          canvas.height = bitmap.height;
          const context = canvas.getContext('2d');
          context.drawImage(bitmap, 0, 0);
          bitmap.close();
          return { width: canvas.width, height: canvas.height, data: context.getImageData(0, 0, canvas.width, canvas.height).data };
        };
        const baseline = await pixels(before);
        const target = await pixels(after);
        if (baseline.width !== target.width || baseline.height !== target.height) return { sameDimensions: false };
        let totalDifference = 0;
        let mismatchedPixels = 0;
        const colors = [new Set(), new Set()];
        for (let offset = 0; offset < baseline.data.length; offset += 4) {
          let largestDifference = 0;
          for (let channel = 0; channel < 3; channel += 1) {
            const difference = Math.abs(baseline.data[offset + channel] - target.data[offset + channel]);
            totalDifference += difference;
            largestDifference = Math.max(largestDifference, difference);
          }
          if (largestDifference > 12) mismatchedPixels += 1;
          for (const [index, image] of [baseline, target].entries()) {
            colors[index].add(`${image.data[offset] >> 4},${image.data[offset + 1] >> 4},${image.data[offset + 2] >> 4}`);
          }
        }
        const pixelCount = baseline.width * baseline.height;
        return {
          sameDimensions: true,
          meanChannelDifference: totalDifference / (pixelCount * 3),
          mismatchRatio: mismatchedPixels / pixelCount,
          baselineColors: colors[0].size,
          targetColors: colors[1].size,
        };
      }, posterCrops);
      await testInfo.attach(`banner-poster-${width}-pixels`, { body: JSON.stringify(comparison, null, 2), contentType: 'application/json' });
      expect(comparison.sameDimensions).toBe(true);
      expect(comparison.baselineColors, 'Reference crop contains the poster photograph').toBeGreaterThan(16);
      expect(comparison.targetColors, 'Updated crop is not a blank video surface').toBeGreaterThan(16);
      expect(comparison.meanChannelDifference, 'Desktop poster crop retains its appearance').toBeLessThanOrEqual(1.5);
      expect(comparison.mismatchRatio, 'Allow only a small rasterization tolerance').toBeLessThanOrEqual(0.01);
    }
  }
});

test('desktop menu remains interactive', async ({ page }) => {
  await openHome(page);
  await page.getByText('Search Engine Marketing', { exact: true }).first().hover();
  await expect(page.getByText('Search Engine Optimization (SEO)', { exact: true }).first()).toBeVisible();
  await expect(page.getByRole('link', { name: 'AI SEO Services', exact: true }).first()).toBeVisible();
  await page.locator('.banner').click({ position: { x: 30, y: 200 } });
  await expect(page.getByText('Search Engine Optimization (SEO)', { exact: true }).first()).toBeHidden();
});

for (const [initialWidth, device] of [[390, 'mobile'], [1000, 'desktop']]) {
test(`marketing service selection and breakpoint changes match the baseline from ${device}`, async ({ page, request }, testInfo) => {
  test.setTimeout(180000);
  const cmsResponse = await request.get(`${cmsBaseURL}home/`);
  expect(cmsResponse.status()).toBe(200);
  const cards = (await cmsResponse.json()).Growth_Section[1].card;
  const normalize = (value) => value.replace(/\s+/g, ' ').trim();
  const services = cards.map((card) => {
    const $ = load(card.description);
    return {
      title: normalize(card.service_name),
      heading: normalize($('h4').first().text()),
      links: $('a').map((_, link) => ({ text: normalize($(link).text()), href: $(link).attr('href') || '#' })).get(),
    };
  });
  expect(services.length).toBeGreaterThan(1);
  const snapshots = [];
  for (const url of [process.env.BASELINE_URL || 'http://localhost:3100', baseURL]) {
    await page.setViewportSize({ width: initialWidth, height: 1000 });
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const firstButton = page.getByRole('button', { name: services[0].title, exact: true }).first();
    await expect(firstButton).toBeVisible();
    // Both responsive branches have their buttons three levels below the
    // shared widget; scope comparisons away from header/footer service links.
    const growth = firstButton.locator('xpath=../../..');
    const readState = () => growth.evaluate((element) => {
      const visible = (node) => node.getClientRects().length > 0 && getComputedStyle(node).visibility !== 'hidden';
      const text = (node) => node.textContent.replace(/\s+/g, ' ').trim();
      return {
        buttons: Array.from(element.querySelectorAll('button')).filter(visible).map(text),
        headings: Array.from(element.querySelectorAll('h4')).filter(visible).map(text),
        links: Array.from(element.querySelectorAll('a')).filter(visible).map((link) => ({ text: text(link), href: link.getAttribute('href') })),
      };
    });
    const states = [];
    const expectService = async (service) => {
      const expected = { buttons: services.map((item) => item.title), headings: [service.heading], links: service.links };
      await expect.poll(readState, { timeout: 15000 }).toEqual(expected);
      states.push(await readState());
    };
    // Preserve the existing first-service default on both viewport sizes.
    await expectService(services[0]);
    await growth.getByRole('button', { name: services[1].title, exact: true }).click();
    await expectService(services[1]);
    // Exercise the exact md boundary in both directions, and a resize within
    // each range. The selected service must survive every transition.
    for (const width of [767, 768, 900, 390, 410]) {
      await page.setViewportSize({ width, height: 1000 });
      await expectService(services[1]);
    }
    await growth.getByRole('button', { name: services[1].title, exact: true }).click();
    await expect.poll(readState).toEqual({ buttons: services.map((item) => item.title), headings: [], links: [] });
    states.push(await readState());
    await growth.getByRole('button', { name: services[0].title, exact: true }).click();
    await expectService(services[0]);
    snapshots.push(states);
  }
  expect(snapshots[1]).toEqual(snapshots[0]);
  await testInfo.attach(`marketing-services-${device}`, { body: JSON.stringify({ baseline: snapshots[0], target: snapshots[1] }, null, 2), contentType: 'application/json' });
});
}

test('runtime headings and footer notice are preserved, with readable reduced motion', async ({ page, request }) => {
  const baselineURL = process.env.BASELINE_URL || 'http://localhost:3100';
  const baselineResponse = await request.get(baselineURL);
  expect(baselineResponse.status()).toBe(200);
  const $ = load(await baselineResponse.text());
  const notices = $('.whitespace-nowrap.tracking-wide.uppercase');
  expect(notices).toHaveLength(1);
  const expectedNotice = notices.text().replace(/\s+/g, ' ').trim();
  expect(expectedNotice).toContain('Important Notice:');
  const headings = [];
  await page.emulateMedia({ reducedMotion: 'reduce' });
  for (const url of [baselineURL, baseURL]) {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await expect(page.getByRole('heading', { name: 'Our Proven Results', exact: true })).toBeAttached({ timeout: 30000 });
    // The existing inline span uses visual margins without a text-node space
    // between "Engine" and "Marketing". Compare the exact inventories below.
    await expect(page.getByRole('heading', { name: /^Frequently Asked Questions About Our Search Engine\s*Marketing Company$/ })).toBeAttached();
    headings.push(await page.locator('h1, h2').evaluateAll((elements) => elements.map((element) => element.textContent.replace(/\s+/g, ' ').trim())));
  }
  expect(headings[1]).toEqual(headings[0]);
  const notice = page.locator('.footer-notice-marquee');
  await expect(notice).toHaveText(expectedNotice);
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 1000 });
    await notice.scrollIntoViewIfNeeded();
    await expect.poll(() => notice.evaluate((element) => ({
      animation: getComputedStyle(element).animationName,
      transform: getComputedStyle(element).transform,
      readable: element.scrollWidth <= element.clientWidth + 1,
    }))).toEqual({ animation: 'none', transform: 'none', readable: true });
  }
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await expect.poll(() => notice.evaluate((element) => {
    const style = getComputedStyle(element);
    return { duration: style.animationDuration, easing: style.animationTimingFunction, repeats: style.animationIterationCount };
  })).toEqual({ duration: '50s', easing: 'linear', repeats: 'infinite' });
  const offset = () => notice.evaluate((element) => new DOMMatrixReadOnly(getComputedStyle(element).transform).m41);
  const initialOffset = await offset();
  await expect.poll(offset).toBeLessThan(initialOffset);
  await expect(notice).toHaveText(expectedNotice);
});

test('blog and news tabs preserve displayed article content, image sources and destinations', async ({ page }, testInfo) => {
  const results = [];
  for (const url of [process.env.BASELINE_URL || 'http://localhost:3100', baseURL]) {
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    const blogs = page.getByRole('button', { name: 'Blogs', exact: true });
    await expect(blogs).toHaveCount(1);
    const widget = blogs.locator('xpath=../..');
    const tabs = [];
    for (const [tab, heading] of [['Blogs', 'Latest Blog Posts & Industry Insights'], ['News', 'Search Marketing News & Trends'], ['Blogs', 'Latest Blog Posts & Industry Insights']]) {
      await widget.getByRole('button', { name: tab, exact: true }).click();
      await expect(widget.locator('h2')).toHaveText(heading);
      const snapshot = await widget.evaluate((element) => {
        const normalize = (text) => text.replace(/\s+/g, ' ').trim();
        const cards = element.querySelectorAll(':scope > .flex.gap-7.mt-7 > div');
        return {
          heading: normalize(element.querySelector('h2').textContent),
          cards: Array.from(cards).map((card) => ({
            text: normalize(card.textContent),
            images: Array.from(card.querySelectorAll('img')).map((image) => {
              const source = new URL(image.getAttribute('src'), location.href);
              const backendURL = /^\/_next\/image\/?$/.test(source.pathname) ? source.searchParams.get('url') : null;
              return { alt: image.alt, src: new URL(backendURL || source.href, location.href).href };
            }),
            links: Array.from(card.querySelectorAll('a')).map((link) => ({ text: normalize(link.textContent), href: link.getAttribute('href') })),
          })),
          viewAll: Array.from(element.querySelectorAll(':scope > .mt-10 a')).map((link) => ({ text: normalize(link.textContent), href: link.getAttribute('href') })),
        };
      });
      expect(snapshot.cards.length).toBeLessThanOrEqual(3);
      if (tab === 'Blogs') expect(snapshot.cards.length).toBeGreaterThan(0);
      expect(snapshot.viewAll).toHaveLength(1);
      expect(snapshot.viewAll[0].text).toBe(`View All ${tab}`);
      expect(new URL(snapshot.viewAll[0].href, url).pathname.replace(/\/$/, '')).toBe(tab === 'Blogs' ? '/blog' : '/news');
      tabs.push(snapshot);
    }
    expect(tabs[2]).toEqual(tabs[0]);
    results.push(tabs);
  }
  expect(results[1]).toEqual(results[0]);
  await testInfo.attach('blog-news-tab-parity', { body: JSON.stringify({ baseline: results[0], target: results[1] }, null, 2), contentType: 'application/json' });
});

test('employee portrait frames reserve the same space before application JavaScript', async ({ page }) => {
  // Keep Next's inline streaming replacements, but prevent application bundles
  // from hydrating. This tests CSS sizing without client effects/Embla setup.
  await page.route('**/*', (route) => route.request().resourceType() === 'script'
    ? route.abort('blockedbyclient') : route.fallback());
  for (const [width, expectedSize] of [[390, 128], [1440, 208]]) {
    await page.setViewportSize({ width, height: 1000 });
    const measurements = [];
    for (const url of [process.env.BASELINE_URL || 'http://localhost:3100', baseURL]) {
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      const portrait = page.locator(employeeSelector).first();
      await expect(portrait).toBeAttached({ timeout: 30000 });
      const bounds = () => portrait.evaluate((image) => {
        const clip = image.closest('.overflow-hidden.rounded-full');
        const frame = clip.parentElement;
        const clipBox = clip.getBoundingClientRect();
        const frameBox = frame.getBoundingClientRect();
        return {
          frameWidth: frameBox.width, frameHeight: frameBox.height,
          clipWidth: clipBox.width, clipHeight: clipBox.height,
          clipTop: clipBox.top - frameBox.top, clipLeft: clipBox.left - frameBox.left,
        };
      });
      // Stylesheets can finish after DOMContentLoaded when scripts are blocked.
      await expect.poll(async () => (await bounds()).frameWidth).toBe(expectedSize);
      const beforeScroll = await bounds();
      await portrait.locator('xpath=..').scrollIntoViewIfNeeded();
      const afterScroll = await bounds();
      expect(afterScroll).toEqual(beforeScroll);
      measurements.push(beforeScroll);
    }
    expect(measurements[1]).toEqual(measurements[0]);
    expect(measurements[1].frameHeight).toBe(expectedSize);
    expect(measurements[1].clipHeight).toBeGreaterThan(0);
  }
});

const portraitSource = (src) => {
  const url = new URL(src, baseURL);
  const backendURL = /^\/_next\/image\/?$/.test(url.pathname) ? url.searchParams.get('url') : null;
  return new URL(backendURL || url.href, baseURL).href;
};

test('every employee portrait uses the image URL supplied by the backend', async ({ request }) => {
  const response = await request.get(baseURL);
  const cmsResponse = await request.get(`${cmsBaseURL}home/`);
  expect(response.status()).toBe(200);
  expect(cmsResponse.status()).toBe(200);
  const employees = (await cmsResponse.json()).ouremployees.filter((employee) => employee.is_featured);
  const html = await response.text();
  const $ = load(html);
  const actual = $(employeeSelector).map((_, image) => ({
    alt: $(image).attr('alt'),
    src: portraitSource($(image).attr('src')),
  })).get();
  expect(employees.length).toBeGreaterThan(0);
  expect(actual).toEqual(employees.map((employee) => ({
    alt: `Profile image of ${employee.image_alt || employee.name}`,
    src: new URL(employee.image || '/images/testimonial-user.svg', baseURL).href,
  })));
  expect(html.includes('/optimized-employees/'), 'No committed local employee images in the server response').toBe(false);
});

for (const fallbackFails of [false, true]) {
test(`backend portraits load lazily and a failed image has a bounded fallback (fallback fails: ${fallbackFails})`, async ({ page, request }) => {
  const response = await request.get(baseURL);
  const $ = load(await response.text());
  const originalImage = portraitSource($(employeeSelector).first().attr('src'));
  const firstAlt = $(employeeSelector).first().attr('alt');
  expect(new URL(originalImage).origin).not.toBe(new URL(baseURL).origin);
  let backendFailures = 0;
  let fallbackFailures = 0;
  await page.route('**/*', async (route) => {
    const request = route.request();
    if (request.resourceType() === 'image') {
      if (portraitSource(request.url()) === originalImage) {
        backendFailures += 1;
        return route.abort('failed');
      }
      if (fallbackFails && new URL(request.url()).pathname === '/images/testimonial-user.svg') {
        fallbackFailures += 1;
        return route.abort('failed');
      }
    }
    return route.fallback();
  });
  await openHome(page);
  await expect(page.locator('[data-employee-carousel] [data-active-slide]').first().locator(employeeSelector)).toHaveCount(8);
  const images = page.locator(employeeSelector);
  const total = await images.count();
  const loadedAtTop = await images.evaluateAll((elements) => elements.filter((image) => image.complete && image.naturalWidth > 0).length);
  expect(loadedAtTop).toBeLessThan(total);
  const first = page.getByAltText(firstAlt, { exact: true });
  // Keep the real component's loading and error handlers in control.
  await expect.poll(async () => {
    await first.evaluate((image) => { image.loading = 'eager'; });
    return first.getAttribute('src');
  }, { timeout: 15000, intervals: [250, 500] }).toMatch(/testimonial-user\.svg/);
  expect(backendFailures).toBeGreaterThan(0);
  await first.evaluate((image) => { image.loading = 'eager'; });
  if (!fallbackFails) {
    await expect.poll(() => first.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);
  } else {
    await expect.poll(() => fallbackFailures).toBeGreaterThan(0);
    await expect.poll(() => first.evaluate((image) => image.complete)).toBe(true);
    const settled = { backendFailures, fallbackFailures };
    await page.waitForTimeout(1000);
    expect({ backendFailures, fallbackFailures }).toEqual(settled);
    expect(await first.evaluate((image) => image.naturalWidth)).toBe(0);
  }
  await expect(first).toHaveClass(/opacity-100/);
  // Offscreen portrait contents can defer paint and CSS transitions. Verify
  // loading state above, then the actual visible fallback after scrolling.
  await page.locator('.employee-card').first().scrollIntoViewIfNeeded();
  await expect.poll(() => first.evaluate((image) => getComputedStyle(image).opacity)).toBe('1');
});
}

test('an updated CMS image URL is displayed without a local photo mapping', async ({ page, request }) => {
  const response = await request.get(baseURL);
  const html = await response.text();
  const $ = load(html);
  const first = $(employeeSelector).first();
  expect(first.length).toBe(1);
  const original = portraitSource(first.attr('src'));
  const replacementURL = new URL(original);
  replacementURL.searchParams.set('employee_image_test_revision', '2');
  const replacement = replacementURL.href;
  // Change only the test browser's HTML/RSC snapshot, never the real CMS.
  // Raster sources also occur URL-encoded inside Next Image's src/srcset.
  expect(html.includes(original), 'Backend source present in serialized employee data').toBe(true);
  const fixtureHtml = html.split(encodeURIComponent(original)).join(encodeURIComponent(replacement))
    .split(original).join(replacement);
  const fixtureSource = portraitSource(load(fixtureHtml)(employeeSelector).first().attr('src'));
  expect(fixtureSource).toBe(replacement);
  let requested = 0;
  const errors = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.route('**/*', async (route) => {
    const req = route.request();
    if (req.isNavigationRequest() && new URL(req.url()).pathname === '/') {
      return route.fulfill({ status: 200, contentType: 'text/html', body: fixtureHtml });
    }
    if (req.resourceType() === 'image' && portraitSource(req.url()) === replacement) {
      requested += 1;
      return route.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="450" height="450"><rect width="450" height="450" fill="#abc"/></svg>' });
    }
    return route.fallback();
  });
  await openHome(page);
  const portrait = page.getByAltText(first.attr('alt'), { exact: true });
  await portrait.evaluate((image) => { image.loading = 'eager'; });
  await expect.poll(async () => portraitSource(await portrait.getAttribute('src'))).toBe(replacement);
  await expect.poll(() => requested).toBeGreaterThan(0);
  await expect.poll(() => portrait.evaluate((image) => image.complete && image.naturalWidth > 0)).toBe(true);
  expect(errors).toEqual([]);
});

test('employee portrait and icon framing match the baseline across responsive sizes and hover', async ({ page, request }, testInfo) => {
  test.setTimeout(240000);
  const baselineURL = process.env.BASELINE_URL || 'http://localhost:3100';
  const baselineResponse = await request.get(baselineURL);
  const targetResponse = await request.get(baseURL);
  expect(baselineResponse.status()).toBe(200);
  expect(targetResponse.status()).toBe(200);
  const beforeHtml = await baselineResponse.text();
  const afterHtml = await targetResponse.text();
  const expectedAlts = extractSeo(beforeHtml, baselineURL).employees;
  const namesFromHtml = (html) => {
    const $ = load(html);
    return $('.employee-card').map((_, card) => $(card).children('p').first().text().trim()).get();
  };
  const expectedNames = namesFromHtml(beforeHtml);
  expect(expectedAlts.length).toBeGreaterThan(0);
  expect(expectedNames).toHaveLength(expectedAlts.length);
  expect(extractSeo(afterHtml, baseURL).employees).toEqual(expectedAlts);
  expect(namesFromHtml(afterHtml)).toEqual(expectedNames);

  // Freeze autoplay before hydration; reduced motion also removes entrance
  // animation as a source of geometry differences between navigations.
  await page.addInitScript(() => {
    Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
    Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
  });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const measurePortrait = (portrait) => portrait.evaluate((image) => {
    const clip = image.closest('.overflow-hidden.rounded-full');
    const frame = clip.parentElement;
    const icon = frame.querySelector('.fade-in');
    const iconImage = icon.querySelector('img');
    const imageBox = image.getBoundingClientRect();
    const clipBox = clip.getBoundingClientRect();
    const frameBox = frame.getBoundingClientRect();
    const iconBox = icon.getBoundingClientRect();
    const iconImageBox = iconImage.getBoundingClientRect();
    const style = getComputedStyle(image);
    return {
      imageWidth: imageBox.width,
      imageHeight: imageBox.height,
      imageLeft: imageBox.left - clipBox.left,
      imageTop: imageBox.top - clipBox.top,
      clipWidth: clipBox.width,
      clipHeight: clipBox.height,
      clipLeft: clipBox.left - frameBox.left,
      clipTop: clipBox.top - frameBox.top,
      frameWidth: frameBox.width,
      frameHeight: frameBox.height,
      objectFit: style.objectFit,
      objectPosition: style.objectPosition,
      clipRadius: getComputedStyle(clip).borderRadius,
      iconWidth: iconBox.width,
      iconHeight: iconBox.height,
      iconLeft: iconBox.left - frameBox.left,
      iconTop: iconBox.top - frameBox.top,
      iconImageWidth: iconImageBox.width,
      iconImageHeight: iconImageBox.height,
      iconImageLeft: iconImageBox.left - iconBox.left,
      iconImageTop: iconImageBox.top - iconBox.top,
    };
  });
  const compareGeometry = (before, after, context) => {
    for (const [key, value] of Object.entries(before)) {
      if (typeof value === 'number') expect(after[key], `${context}: ${key}`).toBeCloseTo(value, 1);
      else expect(after[key], `${context}: ${key}`).toBe(value);
    }
  };
  const comparisons = [];
  let currentCase;
  try {
  for (const [width, expectedFrameSize, expectedFirstSlideCount] of [[390, 128, 2], [700, 160, 6], [1000, 192, 6], [1440, 208, 8], [1600, 208, 10]]) {
    await page.setViewportSize({ width, height: 1000 });
    const measurements = [];
    for (const url of [baselineURL, baseURL]) {
      currentCase = { url, viewportWidth: width, phase: 'loading' };
      await page.mouse.move(0, 0);
      await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 60000 });
      await page.evaluate(() => document.fonts.ready.then(() => true));
      // Wait for responsive grouping to replace the initial mobile SSR shape.
      await expect(page.locator('[data-employee-carousel] [data-active-slide]').first().locator(employeeSelector)).toHaveCount(expectedFirstSlideCount);
      const portraits = page.locator(employeeSelector);
      await expect(portraits).toHaveCount(expectedAlts.length);
      expect(await portraits.evaluateAll((images) => images.map((image) => image.alt))).toEqual(expectedAlts);
      expect(await page.locator('.employee-card').evaluateAll((cards) => cards.map((card) => card.querySelector('p').textContent.trim()))).toEqual(expectedNames);
      const portrait = portraits.first();
      await portrait.scrollIntoViewIfNeeded();
      await expect.poll(() => portrait.evaluate((image) => image.complete && image.naturalWidth > 0), { timeout: 30000 }).toBe(true);
      const iconImage = page.locator('.employee-card').first().getByAltText('chevron icon', { exact: true });
      await expect.poll(() => iconImage.evaluate((image) => image.complete && image.naturalWidth > 0), { timeout: 30000 }).toBe(true);
      currentCase.phase = 'resting';
      await expect.poll(async () => (await measurePortrait(portrait)).clipTop, { message: `${url} at ${width}px: resting portrait offset` }).toBeCloseTo(8, 1);
      const normal = await measurePortrait(portrait);
      currentCase.phase = 'hover';
      const frame = page.locator('.employee-card').first().locator(':scope > div.group');
      // Target the fixed outer frame, not the image that scales and moves.
      // Reacquire its centre if late layout moves it; wait for the actual hover
      // result rather than assuming one fixed sleep covers all transitions.
      await expect.poll(async () => {
        await frame.hover({ position: { x: expectedFrameSize / 2, y: expectedFrameSize / 2 } });
        return (await measurePortrait(portrait)).clipTop;
      }, { timeout: 15000, intervals: [250, 500], message: `${url} at ${width}px: hovered portrait offset` }).toBeCloseTo(0, 1);
      expect(await frame.evaluate((element) => element.matches(':hover')), `${url} at ${width}px: frame remains hovered`).toBe(true);
      await expect.poll(async () => (await measurePortrait(portrait)).imageWidth).toBeCloseTo(normal.imageWidth * 1.05, 1);
      await expect.poll(async () => (await measurePortrait(portrait)).iconTop).toBeCloseTo(0, 1);
      const hover = await measurePortrait(portrait);
      expect(hover.clipTop).toBeCloseTo(0, 1);
      expect(hover.imageWidth).toBeGreaterThan(normal.imageWidth);
      measurements.push({ normal, hover });

      if (url === baseURL && width === 1440) {
        // A resize within one grouping must retain loaded portraits and their
        // DOM state, while Embla remains free to remeasure its viewport.
        await page.mouse.move(0, 0);
        const card = await page.locator('.employee-card').first().elementHandle();
        const image = await portrait.elementHandle();
        const source = await portrait.getAttribute('src');
        await page.setViewportSize({ width: 1460, height: 1000 });
        await expect.poll(() => page.locator('[data-employee-carousel] [data-active-slide]').first().locator(employeeSelector).count()).toBe(8);
        await page.waitForTimeout(350);
        expect(await card.evaluate((element) => element.isConnected)).toBe(true);
        expect(await image.evaluate((element) => element.isConnected && element.complete && element.naturalWidth > 0)).toBe(true);
        await expect(portrait).toHaveAttribute('src', source);
        expect((await measurePortrait(portrait)).frameWidth).toBe(expectedFrameSize);
        await card.dispose();
        await image.dispose();
      }
    }
    const [before, after] = measurements;
    expect(before.normal.frameWidth).toBe(expectedFrameSize);
    expect(before.normal.frameHeight).toBe(expectedFrameSize);
    compareGeometry(before.normal, after.normal, `Resting portrait at viewport width ${width}`);
    compareGeometry(before.hover, after.hover, `Hovered portrait at viewport width ${width}`);
    comparisons.push({ viewportWidth: width, baseline: before, target: after });
  }
  } catch (error) {
    const portrait = page.locator(employeeSelector).first();
    const geometry = await measurePortrait(portrait).catch(() => null);
    await testInfo.attach('employee-framing-failure', {
      body: JSON.stringify({ ...currentCase, geometry, completedComparisons: comparisons }, null, 2),
      contentType: 'application/json',
    });
    throw error;
  }
  await testInfo.attach('employee-portrait-framing', { body: JSON.stringify({ employeeCount: expectedAlts.length, comparisons }, null, 2), contentType: 'application/json' });
});

for (const [name, selector] of [['client', '[data-client-carousel]'], ['employee', '[data-employee-carousel]']]) {
  test(`${name} carousel pauses offscreen and on hidden documents, then resumes`, async ({ page }) => {
    await openHome(page);
    const carousel = page.locator(selector);
    await expect(carousel).toHaveCount(1);
    await carousel.scrollIntoViewIfNeeded();
    await expectCarouselMoves(page, carousel);
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true });
      Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => 'hidden' });
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expectCarouselStopped(page, carousel);
    await page.setViewportSize({ width: 1460, height: 1000 });
    await expectCarouselStopped(page, carousel);
    await page.evaluate(() => {
      delete document.hidden;
      delete document.visibilityState;
      document.dispatchEvent(new Event('visibilitychange'));
    });
    await expectCarouselMoves(page, carousel);
    await page.evaluate(() => scrollTo(0, 0));
    await expectCarouselStopped(page, carousel);
    await carousel.scrollIntoViewIfNeeded();
    await expectCarouselMoves(page, carousel);
  });
}

test('banner carousel respects intentional user stop after it leaves and returns to view', async ({ page }) => {
  await openHome(page);
  const carousel = page.locator('[data-banner-carousel]');
  await carousel.scrollIntoViewIfNeeded();
  await expectCarouselMoves(page, carousel);
  const box = await carousel.boundingBox();
  expect(box).not.toBeNull();
  await page.mouse.move(box.x + Math.min(box.width - 20, 350), box.y + box.height / 2);
  await page.mouse.down();
  await page.mouse.move(box.x + 40, box.y + box.height / 2, { steps: 12 });
  await page.mouse.up();
  await expectCarouselStopped(page, carousel);
  await page.locator(employeeSelector).first().scrollIntoViewIfNeeded();
  await carousel.scrollIntoViewIfNeeded();
  await expectCarouselStopped(page, carousel);
});

for (const route of ['/meet-our-team/', '/about-us/', '/sem/services/', '/contact-us/']) {
  test(`shared components preserve route SEO and runtime: ${route}`, async ({ page, request }, testInfo) => {
    const baselineURL = new URL(route, process.env.BASELINE_URL || 'http://localhost:3100').href;
    const targetURL = new URL(route, baseURL).href;
    const baselineResponse = await request.get(baselineURL, { timeout: 60000 });
    const targetResponse = await request.get(targetURL, { timeout: 60000 });
    expect(baselineResponse.status()).toBe(200);
    expect(targetResponse.status()).toBe(200);
    let beforeHtml = await baselineResponse.text();
    let afterHtml = await targetResponse.text();
    let randomCardValidation = null;
    if (route === '/sem/services/') {
      // The unchanged service banner chooses three statistics with Math.random
      // on every SSR. Validate that exact region against its source inventory,
      // then compare every other piece of content without normalization.
      const pool = JSON.parse(await readFile(new URL('../src/Data/RandomPoints.json', import.meta.url), 'utf8'));
      const compact = (text) => text.replace(/\s+/g, '');
      const allowed = pool.statistics.map((point) => compact(`${point.value || ''}${point.title || ''}${point.description || ''}`));
      const normalizeRandomCards = (html) => {
        const $ = load(html);
        const cards = $('.flip-card');
        expect(cards).toHaveLength(3);
        const contents = cards.map((_, card) => compact($(card).text())).get();
        for (const content of contents) expect(allowed).toContain(content);
        cards.remove();
        return { html: $.html(), verifiedCards: contents };
      };
      const beforeCards = normalizeRandomCards(beforeHtml);
      const afterCards = normalizeRandomCards(afterHtml);
      beforeHtml = beforeCards.html;
      afterHtml = afterCards.html;
      randomCardValidation = { baseline: beforeCards.verifiedCards, target: afterCards.verifiedCards, reason: 'Existing server-side random sample; all three cards checked against the unchanged source pool.' };
    }
    const before = extractSeo(beforeHtml, baselineURL);
    const after = extractSeo(afterHtml, targetURL);
    const comparison = compareSeo(before, after);
    await testInfo.attach('route-seo-comparison', { body: JSON.stringify({ ...comparison, randomCardValidation }, null, 2), contentType: 'application/json' });
    expect(comparison, 'Preserve baseline title, metadata, JSON-LD and all existing SSR content').toMatchObject({ passed: true });
    const errors = [];
    page.on('pageerror', (error) => errors.push(error.message));
    await page.goto(baselineURL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1500);
    const baselineErrors = [...errors];
    errors.length = 0;
    await page.goto(targetURL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1500);
    expect(errors.filter((error) => !baselineErrors.includes(error)), 'No new uncaught browser exceptions').toEqual([]);
    await expect(page.locator('h1').first()).toBeVisible();
    if (route === '/contact-us/') {
      const firstTextInput = page.locator('form input[type="text"]').first();
      await expect(firstTextInput).toBeVisible();
      await firstTextInput.fill('Audit Test');
      await expect(firstTextInput).toHaveValue('Audit Test');
      // Never click submit; network guards also block all lead mutations.
    }
  });
}
