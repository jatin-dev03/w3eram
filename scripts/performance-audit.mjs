import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from '@playwright/test';
import { bannerVideoPattern, chromeOptions, collectPerformanceMetrics, compareSeo, employeeSelector, extractSeo, initializePerformanceObservers, installNetworkGuards } from './audit-support.mjs';

const output = path.resolve(process.env.AUDIT_OUTPUT_DIR || '.performance/audit');
const waitMs = Number(process.env.AUDIT_WAIT_MS || 12000);
const targets = process.env.AUDIT_URL
  ? [{ label: process.env.AUDIT_LABEL || 'target', url: process.env.AUDIT_URL }]
  : [{ label: 'baseline', url: process.env.BASELINE_URL || 'http://localhost:3100' }, { label: 'target', url: process.env.TARGET_URL || 'http://localhost:3101' }];
const viewports = [{ name: 'mobile', width: 390, height: 844, isMobile: true, deviceScaleFactor: 1 }, { name: 'desktop', width: 1440, height: 1000, isMobile: false, deviceScaleFactor: 1 }];
await mkdir(output, { recursive: true });
const browser = await chromium.launch(chromeOptions());
const summary = { generatedAt: new Date().toISOString(), environment: 'Local production browser audit; trackers/lead submissions stubbed, service workers disabled, unthrottled CPU/network. Not field Core Web Vitals or Lighthouse TBT/INP.', targets: {} };

try {
  for (const target of targets) {
    if (!/^[a-z0-9_-]+$/i.test(target.label)) throw new Error('AUDIT_LABEL must contain only letters, numbers, underscores or hyphens.');
    const targetResult = { url: target.url, viewports: {} };
    for (const viewport of viewports) {
      const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height }, isMobile: viewport.isMobile, hasTouch: viewport.isMobile, deviceScaleFactor: viewport.deviceScaleFactor, serviceWorkers: 'block' });
      const blocked = [];
      await installNetworkGuards(context, blocked);
      await context.addInitScript(initializePerformanceObservers);
      const page = await context.newPage();
      page.setDefaultNavigationTimeout(120000);
      const errors = [];
      const requests = [];
      const failures = [];
      const responses = [];
      const finishedResources = [];
      page.on('pageerror', (error) => errors.push(error.message));
      page.on('request', (request) => requests.push({ url: request.url(), type: request.resourceType(), method: request.method() }));
      page.on('requestfailed', (request) => failures.push({ url: request.url(), reason: request.failure()?.errorText }));
      page.on('response', (response) => { if (response.status() >= 400) responses.push({ url: response.url(), status: response.status() }); });
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      const resourceInfo = new Map();
      cdp.on('Network.responseReceived', (event) => resourceInfo.set(event.requestId, { url: event.response.url, type: event.type, fromDiskCache: event.response.fromDiskCache || false }));
      cdp.on('Network.loadingFinished', (event) => finishedResources.push({ ...resourceInfo.get(event.requestId), encodedDataLength: event.encodedDataLength }));
      const response = await page.goto(target.url, { waitUntil: 'domcontentloaded' });
      if (!response || !response.ok()) throw new Error(`${target.label} ${viewport.name}: navigation returned ${response?.status()}`);
      const ssrHtml = await response.text();
      await writeFile(path.join(output, `${target.label}-${viewport.name}-ssr.html`), ssrHtml);
      const ssr = extractSeo(ssrHtml, target.url);
      await page.waitForTimeout(waitMs);
      const initial = await page.evaluate(collectPerformanceMetrics);
      const initialRequests = [...requests];
      const initialResources = [...finishedResources];
      const hydrated = extractSeo(await page.content(), target.url);
      await page.screenshot({ path: path.join(output, `${target.label}-${viewport.name}-top.png`), animations: 'disabled' });
      const employee = page.locator(employeeSelector).first();
      let employeeMetrics = null;
      if (await employee.count()) {
        // Scroll only after initial-load metrics and screenshots are captured.
        await employee.scrollIntoViewIfNeeded({ timeout: 20000 });
        await page.waitForTimeout(6500);
        employeeMetrics = await page.evaluate(collectPerformanceMetrics);
        await page.screenshot({ path: path.join(output, `${target.label}-${viewport.name}-employees.png`), animations: 'disabled' });
      }
      const result = {
        status: response.status(), ssr, hydrated, initial, employeeMetrics, errors, failures, httpErrors: responses, blockedRequests: blocked,
        initialRequests, initialResources,
        initialTransferBytes: initialResources.reduce((sum, resource) => sum + resource.encodedDataLength, 0),
        transferNote: 'Bytes of completed resources at the capture time; in-flight requests are present in initialRequests but their unfinished bytes are excluded.',
        initialVideoRequests: initialRequests.filter((request) => bannerVideoPattern.test(request.url)),
        allResources: finishedResources,
      };
      const filename = `${target.label}-${viewport.name}.json`;
      await writeFile(path.join(output, filename), JSON.stringify(result, null, 2));
      targetResult.viewports[viewport.name] = { artifact: filename, initialTransferBytes: result.initialTransferBytes, initialVideoRequests: result.initialVideoRequests.length, employeeCount: ssr.employees.length, initial: { lcpMs: initial.lcpMs, cls: initial.cls, longTaskCount: initial.longTaskCount, longTaskBlockingMs: initial.longTaskBlockingMs }, errors: errors.length, httpErrors: responses.length };
      console.log(`${target.label} ${viewport.name}: ${Math.round(result.initialTransferBytes / 1024)} KiB transferred; ${initial.longTaskCount} long tasks; ${Math.round(initial.longTaskBlockingMs)} ms long-task excess; CLS ${initial.cls.toFixed(4)}; ${ssr.employees.length} SSR employees.`);
      await context.close();
    }
    summary.targets[target.label] = targetResult;
  }
  summary.comparisons = {};
  for (const viewport of viewports) {
    try {
      const baseline = JSON.parse(await readFile(path.join(output, `baseline-${viewport.name}.json`), 'utf8'));
      const target = JSON.parse(await readFile(path.join(output, `target-${viewport.name}.json`), 'utf8'));
      summary.comparisons[viewport.name] = { ssr: compareSeo(baseline.ssr, target.ssr), hydrated: compareSeo(baseline.hydrated, target.hydrated), initialTransferChangeBytes: target.initialTransferBytes - baseline.initialTransferBytes };
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
  }
  await writeFile(path.join(output, 'summary.json'), JSON.stringify(summary, null, 2));
  console.log(`Audit artifacts: ${output}`);
} finally {
  await browser.close();
}
