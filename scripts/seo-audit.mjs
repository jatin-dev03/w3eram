import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { compareSeo, extractSeo } from './audit-support.mjs';

const output = path.resolve(process.env.AUDIT_OUTPUT_DIR || '.performance/audit');
await mkdir(output, { recursive: true });
const urls = { baseline: process.env.BASELINE_URL || 'http://localhost:3100', target: process.env.TARGET_URL || 'http://localhost:3101' };
const snapshots = {};
for (const [label, url] of Object.entries(urls)) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${label} returned HTTP ${response.status}`);
  const html = await response.text();
  snapshots[label] = { capturedAt: new Date().toISOString(), url, status: response.status, seo: extractSeo(html, url) };
  await writeFile(path.join(output, `${label}-ssr.html`), html);
  await writeFile(path.join(output, `${label}-ssr.json`), JSON.stringify(snapshots[label], null, 2));
}
const comparison = compareSeo(snapshots.baseline.seo, snapshots.target.seo);
await writeFile(path.join(output, 'ssr-comparison.json'), JSON.stringify({ environment: 'Fresh complete HTTP responses; explicit React streamed boundary replacements resolved without executing scripts; text nodes separated, and empty baseline link labels may gain meaningful labels. Full HTML snapshots retained.', ...comparison }, null, 2));
console.log(JSON.stringify(comparison, null, 2));
if (!comparison.passed) process.exitCode = 1;
