import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { chromeOptions } from './audit-support.mjs';

const url = process.env.AUDIT_URL || process.env.TARGET_URL || 'http://localhost:3101';
const label = process.env.AUDIT_LABEL || 'target';
if (!/^[a-z0-9_-]+$/i.test(label)) throw new Error('AUDIT_LABEL must contain only letters, numbers, underscores or hyphens.');
const runs = Number(process.env.LIGHTHOUSE_RUNS || 3);
if (!Number.isInteger(runs) || runs < 1 || runs > 10) throw new Error('LIGHTHOUSE_RUNS must be an integer between 1 and 10.');
const throttlingMethod = process.env.LIGHTHOUSE_THROTTLING_METHOD || 'simulate';
if (!['simulate', 'devtools'].includes(throttlingMethod)) throw new Error('LIGHTHOUSE_THROTTLING_METHOD must be simulate or devtools.');
const timeoutMs = Number(process.env.LIGHTHOUSE_TIMEOUT_MS || 180000);
if (!Number.isFinite(timeoutMs) || timeoutMs < 30000 || timeoutMs > 600000) throw new Error('LIGHTHOUSE_TIMEOUT_MS must be between 30000 and 600000.');
const output = path.resolve(process.env.AUDIT_OUTPUT_DIR || '.performance/audit');
await mkdir(output, { recursive: true });
const blockedUrlPatterns = [
  '*googletagmanager.com/*', '*google-analytics.com/*', '*analytics.google.com/*', '*doubleclick.net/*',
  '*googleadservices.com/*', '*clarity.ms/*', '*hotjar.com/*', '*hs-analytics.net/*', '*hs-banner.com/*',
  '*hs-scripts.com/*', '*hubspot.com/*', '*facebook.net/*', '*facebook.com/tr*', '*google.com/recaptcha/*', '*gstatic.com/recaptcha/*',
  '*hsforms.com/*', '*hsforms.net/*',
];
const results = [];
let previousSummary = null;
if (process.env.LIGHTHOUSE_RESUME === '1') {
  try { previousSummary = JSON.parse(await readFile(path.join(output, `${label}-lighthouse-summary.json`), 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw error; }
  if (previousSummary && previousSummary.url !== url) throw new Error('Cannot resume reports for a different URL. Use a new AUDIT_LABEL.');
  if (previousSummary && (previousSummary.throttlingMethod || 'simulate') !== throttlingMethod) throw new Error('Cannot mix throttling methods. Use a new AUDIT_LABEL.');
}
function summarizeReport(report, index) {
  const value = (id) => report.audits[id]?.numericValue ?? null;
  return { index, fetchTime: report.fetchTime, benchmarkIndex: report.environment?.benchmarkIndex ?? null, runtimeError: report.runtimeError || null, runWarnings: report.runWarnings || [], scores: Object.fromEntries(Object.entries(report.categories).map(([name, category]) => [name, category.score === null ? null : Math.round(category.score * 100)])), lcpMs: value('largest-contentful-paint'), tbtMs: value('total-blocking-time'), cls: value('cumulative-layout-shift'), fcpMs: value('first-contentful-paint'), speedIndexMs: value('speed-index'), totalByteWeight: value('total-byte-weight'), settings: report.configSettings };
}
const profilesRoot = path.join(output, 'chrome-profiles');
await mkdir(profilesRoot, { recursive: true });
for (let index = 1; index <= runs; index += 1) {
  if (process.env.LIGHTHOUSE_RESUME === '1') {
    try {
      const previous = JSON.parse(await readFile(path.join(output, `${label}-lighthouse-mobile-${index}.json`), 'utf8'));
      if (previous.configSettings?.throttlingMethod !== throttlingMethod) throw new Error('Retained report uses a different throttling method. Use a new AUDIT_LABEL.');
      if (!previous.requestedUrl || new URL(previous.requestedUrl).href !== new URL(url).href) throw new Error('Retained report uses a different URL. Use a new AUDIT_LABEL.');
      results.push(summarizeReport(previous, index));
      console.log(`Retained ${label} mobile Lighthouse ${index}/${runs} from ${previous.fetchTime}.`);
      continue;
    } catch (error) { if (error.code !== 'ENOENT') throw error; }
    const previousFailure = previousSummary?.results.find((result) => result.index === index && result.failure);
    if (previousFailure) {
      results.push(previousFailure);
      console.log(`Retained ${label} mobile Lighthouse ${index}/${runs} failure: ${previousFailure.failure}`);
      continue;
    }
  }
  const profile = await mkdtemp(path.join(profilesRoot, `${label}-${index}-`));
  const chrome = await launch({ userDataDir: profile, chromePath: chromeOptions().executablePath, chromeFlags: ['--headless=new', '--no-first-run', '--disable-background-networking', '--disable-dev-shm-usage'], logLevel: 'error' });
  let timeout;
  try {
    const result = await Promise.race([
      lighthouse(url, { port: chrome.port, logLevel: 'error', output: ['json', 'html'], onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'], blockedUrlPatterns, throttlingMethod }),
      new Promise((_, reject) => { timeout = setTimeout(() => reject(new Error(`Lighthouse exceeded the ${timeoutMs} ms per-run timeout`)), timeoutMs); }),
    ]);
    if (!result) throw new Error('Lighthouse returned no result.');
    const report = result.lhr;
    await writeFile(path.join(output, `${label}-lighthouse-mobile-${index}.json`), result.report[0]);
    await writeFile(path.join(output, `${label}-lighthouse-mobile-${index}.html`), result.report[1]);
    if (process.env.LIGHTHOUSE_SAVE_TRACE === '1') {
      await writeFile(path.join(output, `${label}-lighthouse-mobile-${index}-trace.json`), JSON.stringify(result.artifacts.Trace));
    }
    const run = summarizeReport(report, index);
    results.push(run);
    console.log(`${label} mobile Lighthouse ${index}/${runs}: performance ${run.scores.performance}; LCP ${Math.round(run.lcpMs)} ms; TBT ${Math.round(run.tbtMs)} ms; CLS ${run.cls}; bytes ${run.totalByteWeight}${run.runtimeError ? `; ERROR ${run.runtimeError.code}` : ''}`);
  } catch (error) {
    const failure = { index, failure: error.message };
    results.push(failure);
    await writeFile(path.join(output, `${label}-lighthouse-mobile-${index}-failure.json`), JSON.stringify(failure, null, 2));
    console.error(`${label} mobile Lighthouse ${index}/${runs} failed: ${error.message}`);
  } finally {
    clearTimeout(timeout);
    await chrome.kill();
    // Only remove this script's freshly-created profile within the audit output.
    const relativeProfile = path.relative(profilesRoot, profile);
    if (relativeProfile && !relativeProfile.startsWith('..') && !path.isAbsolute(relativeProfile)) {
      try { await rm(profile, { recursive: true, force: true, maxRetries: 10, retryDelay: 100 }); }
      catch (error) { console.warn(`Chrome profile cleanup deferred: ${error.code}`); }
    }
  }
}
const median = (key) => {
  const values = results.filter((result) => !result.failure && !result.runtimeError && typeof result[key] === 'number').map((result) => result[key]).sort((a, b) => a - b);
  if (!values.length) return null;
  return values.length % 2 ? values[Math.floor(values.length / 2)] : (values[values.length / 2 - 1] + values[values.length / 2]) / 2;
};
const summary = { label, url, throttlingMethod, successfulRuns: results.filter((result) => !result.failure && !result.runtimeError).length, attemptedRuns: results.length, environment: `Local production mobile Lighthouse, ${throttlingMethod} throttling, fresh Chrome per run; third-party tracking/reCAPTCHA blocked. No form submissions. Lab measurements, not field INP or a Core Web Vitals pass.`, blockedUrlPatterns, results, median: { lcpMs: median('lcpMs'), tbtMs: median('tbtMs'), cls: median('cls'), fcpMs: median('fcpMs'), totalByteWeight: median('totalByteWeight') } };
await writeFile(path.join(output, `${label}-lighthouse-summary.json`), JSON.stringify(summary, null, 2));
console.log(`Lighthouse summary: ${path.join(output, `${label}-lighthouse-summary.json`)}`);
if (results.some((result) => result.failure || result.runtimeError)) process.exitCode = 1;
