import { test, expect } from '@playwright/test';
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { chromeOptions } from '../scripts/audit-support.mjs';

const require = createRequire(import.meta.url);
const { webpack } = require('next/dist/compiled/webpack/webpack');
const root = process.cwd();
const output = path.join(root, '.performance', 'pricing-ssr-tests');
let frontend, api, origin, serverModule, fixture, originalFetch;
let mode = 'ok';
const calls = [];
test.use({ launchOptions: chromeOptions(), serviceWorkers: 'block' });
test.describe.configure({ mode: 'serial' });

async function listen(server) {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return 'http://127.0.0.1:' + server.address().port;
}

test.beforeAll(async () => {
  test.setTimeout(120000);
  fixture = JSON.parse(await readFile(path.join(root, 'tests/fixtures/us-pricing.json'), 'utf8'));
  await mkdir(output, { recursive: true });
  for (const target of ['web', 'node']) {
    await new Promise((resolve, reject) => {
      const compiler = webpack({
        mode: 'development', target, devtool: false,
        entry: path.join(root, target === 'web' ? 'tests/fixtures/pricing-entry.tsx' : 'tests/fixtures/pricing-server.tsx'),
        output: { path: output, filename: target + '.cjs', ...(target === 'node' ? { library: { type: 'commonjs2' } } : {}) },
        resolve: { extensions: ['.tsx', '.ts', '.js'], alias: { '@': path.join(root, 'src') } },
        module: { rules: [{ test: /\.tsx?$/, exclude: /node_modules/, use: path.join(root, 'tests/support/pricing-loader.cjs') }] },
      });
      compiler.run((error, stats) => {
        compiler.close(() => {});
        if (error || stats.hasErrors()) reject(error || new Error(stats.toString({ all: false, errors: true })));
        else resolve();
      });
    });
  }
  serverModule = require(path.join(output, 'node.cjs'));
  originalFetch = globalThis.fetch;
  api = createServer((request, response) => {
    calls.push({ url: request.url, headers: request.headers });
    response.setHeader('content-type', 'application/json');
    if (mode === '503' || mode === '404') { response.statusCode = Number(mode); return response.end('{}'); }
    if (mode === 'invalid-json') return response.end('{');
    const data = structuredClone(fixture);
    const india = mode === 'detected-inr' || request.headers['x-forwarded-for'] === '203.145.184.13';
    data.currency = {
      code: india ? 'INR' : 'USD', symbol: india ? '₹' : '$',
      country: request.headers['x-forwarded-for'] ? (india ? 'IN' : 'US') : null,
      converted: india,
    };
    if (india) {
      // Controlled INR fixture, not an exchange-rate implementation.
      const rows = data.data.packagecategory[0].card;
      const monthly = rows.find(row => row.title === 'Monthly Pricing');
      monthly.basic_type = '₹37,900'; monthly.advance_type = '₹66,300'; monthly.professional_type = '₹1,51,800';
    }
    if (mode === 'header-currency') {
      response.setHeader('X-Currency', data.currency.code);
      delete data.currency;
    }
    if (mode === 'missing-currency') delete data.currency;
    if (mode === 'invalid-row') data.data.packagecategory[0].card[0].basic_type = { invalid: true };
    if (mode === 'blank-row') data.data.packagecategory[0].card.push(null, { title: '' });
    response.end(JSON.stringify(data));
  });
  const mockOrigin = await listen(api);
  // Test-only transport interception. Production code always builds the real BASE_URL.
  globalThis.fetch = (input, options) => {
    const url = new URL(String(input));
    if (url.origin !== 'https://www.w3era.com' || !url.pathname.startsWith('/api/service-package/')) {
      throw new Error('Unexpected pricing URL: ' + url);
    }
    return originalFetch(new URL(url.pathname + url.search, mockOrigin), options);
  };
  const bundle = await readFile(path.join(output, 'web.cjs'));
  frontend = createServer(async (request, response) => {
    response.setHeader('Cache-Control', 'private, no-store');
    if (request.url === '/favicon.ico') { response.statusCode = 204; return response.end(); }
    if (request.url === '/pricing.js') {
      response.setHeader('Content-Type', 'application/javascript');
      return response.end(bundle);
    }
    try {
      const incoming = new Headers();
      for (const [key, value] of Object.entries(request.headers)) if (typeof value === 'string') incoming.set(key, value);
      const { html, props } = await serverModule.renderPricing(incoming);
      response.setHeader('Content-Type', 'text/html; charset=utf-8');
      const json = JSON.stringify(props).replaceAll('<', '\\u003c');
      response.end('<!doctype html><html><body><div id="root">' + html +
        '</div><script id="pricing-props" type="application/json">' + json +
        '</script><script src="/pricing.js"></script></body></html>');
    } catch {
      response.statusCode = 502;
      response.end('Pricing API unavailable');
    }
  });
  origin = await listen(frontend);
});
test.beforeEach(() => { mode = 'ok'; calls.length = 0; });
test.afterAll(async () => {
  if (frontend) await new Promise(resolve => frontend.close(resolve));
  if (api) await new Promise(resolve => api.close(resolve));
  globalThis.fetch = originalFetch;

});

test('forwards one validated visitor IP and ignores country/cookie headers', async ({ request }) => {
  const response = await request.get(origin, { headers: {
    'X-Real-IP': '203.145.184.13',
    'X-Forwarded-For': '198.51.100.10, 127.0.0.1',
    'X-Country-Code': 'US', Cookie: 'private=do-not-forward',
  } });
  expect(response.ok()).toBe(true);
  expect(calls).toHaveLength(1);
  expect(calls[0].headers['x-forwarded-for']).toBe('203.145.184.13');
  expect(calls[0].headers['x-country-code']).toBeUndefined();
  expect(calls[0].headers.cookie).toBeUndefined();
  expect(calls[0].headers['cache-control']).toMatch(/no-cache|no-store/);
});

for (const [ip, amount, code] of [['203.145.184.13', '₹37,900', 'INR'], ['198.51.100.10', '$399', 'USD']]) {
  test(code + ' is in actual HTML and remains usable without JavaScript', async ({ browser, request }) => {
    const response = await request.get(origin, { headers: { 'X-Real-IP': ip } });
    const html = (await response.text()).split('<script')[0];
    expect(html).toContain(amount);
    expect(html).toContain('Basic');
    expect(html).toContain('Agency Expertise &amp; Support');
    expect(html).not.toContain('Loading pricing');
    const context = await browser.newContext({ javaScriptEnabled: false, extraHTTPHeaders: { 'X-Real-IP': ip } });
    const page = await context.newPage();
    await page.goto(origin);
    await expect(page.getByText(amount, { exact: true })).toBeVisible();
    const section = page.locator('details').first();
    await section.locator('summary').click();
    await expect(section.locator('table')).toBeVisible();
    await expect(page.getByRole('link', { name: 'Get a quote' }).first()).toHaveAttribute('href', '/get-a-free-quote');
    await context.close();
  });
}

test('unknown or malformed IP uses backend USD default with an explicit label', async ({ request }) => {
  for (const realIp of ['', 'not-an-ip', '1.2.3.4, 5.6.7.8']) {
    const response = await request.get(origin, { headers: { 'X-Real-IP': realIp } });
    const html = await response.text();
    expect(html).toContain('Showing default pricing in USD.');
    expect(html).toContain('$399');
    expect(calls.at(-1).headers['x-forwarded-for']).toBeUndefined();
  }
});

test('fallback takes only the first X-Forwarded-For IP and supports IPv6', () => {
  expect(serverModule.getVisitorIp(new Headers({ 'x-forwarded-for': '203.145.184.13, 127.0.0.1' }))).toBe('203.145.184.13');
  expect(serverModule.getVisitorIp(new Headers({ 'x-real-ip': '2001:db8::1' }))).toBe('2001:db8::1');
  expect(serverModule.getVisitorIp(new Headers({ 'x-forwarded-for': 'bad, 203.145.184.13' }))).toBeUndefined();
});

test('sequential regional requests cannot reuse another visitors pricing', async ({ request }) => {
  for (const ip of ['203.145.184.13', '198.51.100.10', '203.145.184.13']) {
    const response = await request.get(origin, { headers: { 'X-Real-IP': ip } });
    expect(await response.text()).toContain(ip === '203.145.184.13' ? '₹37,900' : '$399');
  }
  expect(calls).toHaveLength(3);
});

test('hydration preserves one table tree and performs no browser API fetch', async ({ page }) => {
  const errors = [];
  const browserApiCalls = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('request', request => { if (request.url().includes('/api/')) browserApiCalls.push(request.url()); });
  await page.setExtraHTTPHeaders({ 'X-Real-IP': '198.51.100.10' });
  await page.goto(origin, { waitUntil: 'networkidle' });
  await expect(page.locator('[data-pricing-table]')).toHaveCount(1);
  await expect(page.getByText('$399', { exact: true })).toHaveCount(1);
  await page.locator('summary').first().click();
  await expect(page.locator('details').first().locator('table')).toBeVisible();
  expect(browserApiCalls).toEqual([]);
  expect(errors).toEqual([]);
  expect(calls).toHaveLength(1);
});

for (const failure of ['503', '404', 'invalid-json', 'missing-currency', 'invalid-row']) {
  test('API ' + failure + ' never produces fabricated default prices', async ({ request }) => {
    mode = failure;
    const response = await request.get(origin);
    expect(response.status()).toBe(502);
    expect(await response.text()).not.toContain('$399');
  });
}

test('blank CMS rows are safely omitted', async ({ request }) => {
  mode = 'blank-row';
  const response = await request.get(origin);
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain('$399');
});

test('pricing uses the shared public BASE_URL and preserves its API path', () => {
  expect(String(serverModule.getServicePackageUrl('seo/pricing/local-seo-packages')))
    .toBe('https://www.w3era.com/api/service-package/seo/pricing/local-seo-packages/');
  expect(() => serverModule.getServicePackageUrl('../private')).toThrow(/Invalid service slug/);
});

test('valid backend INR response is accepted even when no forwarded visitor IP exists', async ({ request }) => {
  mode = 'detected-inr';
  const response = await request.get(origin);
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain('₹37,900');
});
test('current public API response with X-Currency and no JSON currency block renders', async ({ request }) => {
  mode = 'header-currency';
  const response = await request.get(origin, { headers: { 'X-Real-IP': '203.145.184.13' } });
  expect(response.ok()).toBe(true);
  expect(await response.text()).toContain('₹37,900');
});