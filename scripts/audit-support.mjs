import { existsSync } from 'node:fs';
import { load } from 'cheerio';

export const employeeSelector = 'img[alt^="Profile image of "]';
export const bannerVideoPattern = /home-banner\.(?:mp4|webm)/i;
const trackerHost = /(^|\.)(googletagmanager\.com|google-analytics\.com|analytics\.google\.com|doubleclick\.net|googleadservices\.com|clarity\.ms|hotjar\.com|hs-analytics\.net|hs-banner\.com|hs-scripts\.com|hubspot\.com|facebook\.net|facebook\.com)$/i;

export function chromeOptions() {
  const supplied = process.env.CHROME_PATH;
  const windowsChrome = 'C:/Program Files/Google/Chrome/Application/chrome.exe';
  return {
    headless: true,
    ...(supplied ? { executablePath: supplied } : existsSync(windowsChrome) ? { executablePath: windowsChrome } : {}),
  };
}

// Prevent audits from recording page views/conversions or sending real lead data.
// Application/CMS/media GETs remain real, so these are controlled lab results.
export async function installNetworkGuards(context, recorded = []) {
  await context.route('**/*', async (route) => {
    const request = route.request();
    const url = new URL(request.url());
    const blocked = !['GET', 'HEAD', 'OPTIONS'].includes(request.method()) ||
      trackerHost.test(url.hostname) ||
      /(?:google\.com|gstatic\.com)$/.test(url.hostname) && /recaptcha/.test(url.pathname) ||
      /(^|\.)(hsforms\.com|hsforms\.net)$/.test(url.hostname);
    if (!blocked) return route.continue();
    recorded.push({ url: request.url(), method: request.method(), type: request.resourceType() });
    return route.fulfill({ status: 200, contentType: request.resourceType() === 'script' ? 'application/javascript' : 'text/plain', body: '' });
  });
}

function normalizeText(value = '') {
  return value.replace(/\s+/g, ' ').trim();
}

export function canonicalJson(value) {
  if (Array.isArray(value)) return value.map(canonicalJson);
  if (value && typeof value === 'object') return Object.fromEntries(Object.keys(value).sort().map((key) => [key, canonicalJson(value[key])]));
  return value;
}

export function extractSeo(html, pageUrl) {
  // Parse noscript as markup rather than counting its literal <img ...> source
  // as page copy. Resolve only React's explicit streamed boundary operations;
  // never evaluate downloaded scripts.
  const $ = load(html, { scriptingEnabled: false });
  const streamedOperations = $('script').map((_, script) => $(script).text()).get()
    .flatMap((script) => Array.from(script.matchAll(/\$(RC|RS)\("([BSP]:[a-z0-9]+)","([BSP]:[a-z0-9]+)"\)/gi)));
  for (const [, operation, firstId, secondId] of streamedOperations) {
    const boundary = $(`[id="${operation === 'RC' ? firstId : secondId}"]`).first();
    const segment = $(`[id="${operation === 'RC' ? secondId : firstId}"]`).first();
    if (!boundary.length || !segment.length) continue;
    if (operation === 'RC') {
      let sibling = boundary[0].next;
      let depth = 0;
      while (sibling) {
        const next = sibling.next;
        if (sibling.type === 'comment') {
          if (sibling.data === '/$') {
            if (depth === 0) break;
            depth -= 1;
          } else if (['$', '$?', '$!'].includes(sibling.data)) depth += 1;
        }
        $(sibling).remove();
        sibling = next;
      }
    }
    boundary.replaceWith(segment.contents());
    segment.remove();
  }
  const origin = new URL(pageUrl).origin;
  const href = (value = '') => value.startsWith(origin) ? value.slice(origin.length) || '/' : value;
  const title = normalizeText($('title').text());
  // next/font adds this internal rendering marker when size-adjust fonts are
  // preloaded. It carries no SEO value; compare all actual metadata unchanged.
  // Next 16 serializes keywords: '' as an empty tag; Next 14 omitted it.
  // Ignore only that empty value, while still comparing every populated keyword.
  const metadata = $('meta[name]:not([name="next-size-adjust"]):not([name="keywords"][content=""]), meta[property], link[rel="canonical"], link[rel="alternate"]').map((_, element) => {
    const attributes = element.attribs;
    const keys = ['name', 'property', 'content', 'rel', 'href', 'hreflang'];
    return Object.fromEntries(keys.filter((key) => attributes[key] !== undefined).map((key) => [key, key === 'href' ? href(attributes[key]) : attributes[key]]));
  }).get();
  const schemas = $('script[type="application/ld+json"]').map((_, element) => {
    const raw = $(element).text();
    try { return { valid: true, value: canonicalJson(JSON.parse(raw)) }; }
    catch { return { valid: false, raw }; }
  }).get();
  $('script, style, template, nextjs-portal').remove();
  const headings = $('h1,h2,h3,h4,h5,h6').map((_, element) => ({ level: element.tagName, text: normalizeText($(element).text()) })).get();
  const links = $('a[href]').map((_, element) => ({ href: href($(element).attr('href')), text: normalizeText($(element).text()), label: $(element).attr('aria-label') || '', rel: $(element).attr('rel') || '' })).get();
  const employees = $(employeeSelector).map((_, element) => $(element).attr('alt')).get();
  const textNodes = [];
  const collectText = (node) => {
    if (node.type === 'text') textNodes.push(node.data);
    else for (const child of node.children || []) collectText(child);
  };
  for (const body of $('body').get()) collectText(body);
  return { title, metadata, schemas, headings, links, employees, bodyText: normalizeText(textNodes.join(' ')) };
}

function missingItems(before, after) {
  const remaining = new Map();
  for (const item of after) {
    const key = JSON.stringify(item);
    remaining.set(key, (remaining.get(key) || 0) + 1);
  }
  const missing = [];
  for (const item of before) {
    const key = JSON.stringify(item);
    if (remaining.get(key)) remaining.set(key, remaining.get(key) - 1);
    else missing.push(item);
  }
  return missing;
}

export function compareSeo(before, after) {
  const missingHeadings = missingItems(before.headings.filter((heading) => heading.text), after.headings);
  const linkIdentity = (link) => ({ href: link.href, text: link.text, label: link.label });
  const remainingLinks = after.links.map(linkIdentity);
  const missingLinks = [];
  for (const link of before.links.map(linkIdentity)) {
    const matchingIndex = remainingLinks.findIndex((candidate) => candidate.href === link.href &&
      (!link.text || candidate.text === link.text) && (!link.label || candidate.label === link.label));
    if (matchingIndex < 0) missingLinks.push(link);
    else remainingLinks.splice(matchingIndex, 1);
  }
  const missingEmployees = missingItems(before.employees, after.employees);
  const missingWords = missingItems(before.bodyText.split(' '), after.bodyText.split(' '));
  const sameTitle = before.title === after.title;
  // Moving a canonical link from a client head component to server metadata
  // may change tag order without changing any metadata value or duplicate count.
  const sameMetadata = !missingItems(before.metadata, after.metadata).length && !missingItems(after.metadata, before.metadata).length;
  const sameSchemas = JSON.stringify(before.schemas) === JSON.stringify(after.schemas);
  const missingSchemas = missingItems(before.schemas, after.schemas);
  return {
    passed: sameTitle && sameMetadata && !missingSchemas.length && !missingHeadings.length && !missingLinks.length && !missingEmployees.length && !missingWords.length,
    sameTitle, sameMetadata, sameSchemas, missingSchemas, addedSchemaCount: after.schemas.length - before.schemas.length, missingHeadings, missingLinks, missingEmployees, missingWords,
    note: 'Preservation check allows newly server-rendered content. Word/link inventories are a regression aid, not a ranking guarantee. Review any changes against the CMS snapshot.',
  };
}

// Runs before application JavaScript. Long-task excess is deliberately not called
// TBT: Lighthouse defines a separate FCP-to-TTI measurement window.
export function initializePerformanceObservers() {
  window.__performanceAudit = { longTasks: [], shifts: [], lcp: null };
  for (const type of ['longtask', 'layout-shift', 'largest-contentful-paint']) {
    try {
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (type === 'longtask') window.__performanceAudit.longTasks.push({ startTime: entry.startTime, duration: entry.duration });
          if (type === 'layout-shift' && !entry.hadRecentInput) window.__performanceAudit.shifts.push({ startTime: entry.startTime, value: entry.value });
          if (type === 'largest-contentful-paint') window.__performanceAudit.lcp = { startTime: entry.startTime, size: entry.size, element: entry.element?.tagName || null };
        }
      }).observe({ type, buffered: true });
    } catch { /* An unavailable browser entry type is left absent. */ }
  }
}

export function collectPerformanceMetrics() {
  const data = window.__performanceAudit;
  let maxSession = 0;
  let sessionValue = 0;
  let sessionStart = 0;
  let lastShift = 0;
  for (const shift of data.shifts) {
    if (shift.startTime - lastShift > 1000 || shift.startTime - sessionStart > 5000) {
      sessionStart = shift.startTime;
      sessionValue = 0;
    }
    sessionValue += shift.value;
    maxSession = Math.max(maxSession, sessionValue);
    lastShift = shift.startTime;
  }
  const navigation = performance.getEntriesByType('navigation')[0];
  return {
    observedAtMs: performance.now(),
    lcpMs: data.lcp?.startTime ?? null,
    cls: maxSession,
    longTaskCount: data.longTasks.length,
    longTaskBlockingMs: data.longTasks.reduce((sum, task) => sum + Math.max(0, task.duration - 50), 0),
    longestTaskMs: Math.max(0, ...data.longTasks.map((task) => task.duration)),
    navigation: navigation ? { ttfbMs: navigation.responseStart, domContentLoadedMs: navigation.domContentLoadedEventEnd, loadMs: navigation.loadEventEnd } : null,
    viewport: { width: innerWidth, height: innerHeight, documentWidth: document.documentElement.scrollWidth, documentHeight: document.documentElement.scrollHeight },
    employees: Array.from(document.querySelectorAll('img[alt^="Profile image of "]')).map((image) => ({ alt: image.alt, src: image.currentSrc || image.src, complete: image.complete, naturalWidth: image.naturalWidth })),
    videos: Array.from(document.querySelectorAll('video')).map((video) => ({ currentSrc: video.currentSrc, paused: video.paused, width: video.getBoundingClientRect().width, height: video.getBoundingClientRect().height })),
  };
}
