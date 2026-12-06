These checks use the production homepage, real CMS content and real media GETs. Analytics, reCAPTCHA and lead submissions are stubbed so verification cannot create conversions or leads. This controlled environment must be stated when reporting results.

The default development and production scripts now use Next.js 16's Turbopack. The Windows Webpack font-manifest repair is no longer registered in `next.config.mjs`; Turbopack produces its own font manifest. Keep the production font-preload assertions in `performance.spec.mjs` enabled when changing bundlers. The legacy compatibility scripts and their fixture tests remain available but are inactive.

For bundler comparisons, use an unchanged build of the same source revision with Webpack as `BASELINE_URL`. The banner-poster check supports both the older native-poster baseline and the current CSS-poster baseline. Run `tests/upgrade.spec.mjs`, `tests/performance.spec.mjs`, and `tests/ui-compatibility.spec.mjs` against the production target. Compare development separately; a passing development server does not establish production compatibility.

Turbopack migration verification (21 October 2026, Windows, Next 16.4.0): production build and its TypeScript check passed; an isolated development server returned the homepage with HTTP 200. All 12 upgrade checks, 23 performance regressions, 24 responsive layout comparisons, and 19 fixture tests passed. The first combined browser run passed 46/47; the poster test assumed a historical native-poster baseline, was corrected as described above, and passed on its focused rerun. The baseline was the unchanged `589f7c0` source built with Webpack. Lint completed with zero errors and 16 existing warnings. Google Fonts network access was required for the build. These checks do not certify live analytics, real submissions, every route, or a performance improvement; no deployment was performed.

Install the repository dependencies, build the app, and start it on port 3101. Route preservation tests also need an unchanged production baseline on port 3100 (or set `BASELINE_URL` to its address) before running:

```powershell
$env:TARGET_URL = 'http://localhost:3101'
$env:BASELINE_URL = 'http://localhost:3100'
npx playwright test tests/performance.spec.mjs --workers=1 --reporter=list
```

The tests use installed Google Chrome on Windows. Set `CHROME_PATH` to another browser executable if required, or install Playwright Chromium on other platforms. They verify server-rendered SEO essentials, employee inventory, backend-to-generic image fallback/lazy loading, incremental external-link rules, mobile video loading and resize behavior, menus, safe input typing, tracking bootstrap configuration, and carousel pause/resume. Representative `/meet-our-team/`, `/about-us/`, `/sem/services/` and `/contact-us/` routes are compared against baseline SSR and checked for new browser exceptions. The hidden-document case simulates the visibility event explicitly; it does not claim to measure operating-system tab throttling.

The analytics regression retains both `GTM-WJW2WL3` and the explicit `G-SQ89MG760K` integration. It checks one application loader per ID, one explicit GA4 config command, GTM-start-before-GA4 ordering, retained existing dataLayer/gtag objects and queued events, linker/developer settings, Facebook pixel initialization, and no repeated bootstrap during client navigation to the quote page. Google scripts are stubbed: these assertions do not prove event receipt, consent behavior or deduplication of tags inside the published GTM container. Verify those separately with GTM Preview and GA4 DebugView using approved test traffic.

The employee source test compares every homepage portrait to the CMS `home/` API's featured employees, including images that previously had local overrides. Run against matching CMS/page-cache snapshots. Two failure cases verify the backend image falls back to the generic placeholder and stops retrying if that placeholder fails too. Another test versions one image URL in a browser-only HTML/RSC fixture (including encoded Next Image URLs) and serves a tiny SVG response for it; it does not write to the backend or measure image fidelity/performance. Layout and SEO checks continue using real server responses and media. Earlier audit reports with local photo overrides are historical and do not measure the restored backend image flow.

Capture a browser audit against an unchanged production build before editing, then repeat against the changed production build using the same CMS data and environment:

```powershell
$env:AUDIT_URL = 'http://localhost:3100'
$env:AUDIT_LABEL = 'baseline'
node scripts/performance-audit.mjs
$env:AUDIT_URL = 'http://localhost:3101'
$env:AUDIT_LABEL = 'target'
node scripts/performance-audit.mjs
```

Alternatively, unset `AUDIT_URL`, set `BASELINE_URL` and `TARGET_URL`, and run the script once to compare two running servers. `AUDIT_OUTPUT_DIR` defaults to `.performance/audit`; `AUDIT_WAIT_MS` defaults to 12000. Each run saves mobile/desktop initial viewport and employee screenshots, server HTML/hydrated SEO inventories, resource URLs and bytes of completed resources, browser errors, LCP/CLS observations, and long-task statistics. In-flight resources are listed but their unfinished bytes are not included in the initial transfer total. `summary.json` compares baseline and target title, metadata, JSON-LD, headings, links, employee names and word inventories when both artifact sets exist. Added server-rendered content is allowed, while removed content is reported for review. A live CMS change between runs also appears as a difference.

For a lightweight comparison of fresh, complete server responses, run `node scripts/seo-audit.mjs` with `BASELINE_URL` and `TARGET_URL`. It saves both raw HTML responses and `ssr-comparison.json`. Extraction resolves only explicit React `$RC`/`$RS` stream replacements without executing scripts, parses `noscript` as HTML, and separates text nodes so adjacent blocks do not become artificial concatenated words. It allows an empty baseline link label to gain a meaningful label at the same URL, while preserving all existing meaningful labels and link counts. Existing random service-banner statistics are handled only in the SEM route regression: exactly three cards must each match the unchanged source inventory before that region is omitted from the strict remainder comparison.

The browser audit is **unthrottled**. Its long-task blocking sum is **not Lighthouse TBT**, and it does not measure field INP. Use repeated mobile Lighthouse production runs for lab TBT and compare medians with the same settings; use production real-user monitoring/PageSpeed field data for the 75th-percentile Core Web Vitals pass. Local runs and screenshots cannot guarantee real-user passing values or search ranking.

For repeatable mobile Lighthouse reports, use the same `AUDIT_URL`, `AUDIT_LABEL` and optional `AUDIT_OUTPUT_DIR`:

```powershell
$env:LIGHTHOUSE_RUNS = '3'
node scripts/lighthouse-audit.mjs
```

Each run launches a fresh headless Chrome, uses Lighthouse's default simulated mobile throttling, blocks the same tracking/reCAPTCHA domains, and saves HTML/JSON reports plus medians for LCP, TBT, CLS, FCP and resource bytes. Keep warnings/failures in the report rather than discarding unsuccessful runs. Blocking third parties changes the scores, so compare this controlled baseline with the same controlled target and separately verify production tracking after deployment.

For a separate diagnostic using real browser CPU/network throttling, set `LIGHTHOUSE_THROTTLING_METHOD=devtools` and use a new `AUDIT_LABEL`. The default is `simulate`; never combine measurements from the two methods into one median. The summary records the method and attempted/successful run counts. Any failed run makes the command exit nonzero after saving the reports. Each run has a 180-second watchdog, configurable through `LIGHTHOUSE_TIMEOUT_MS` (30000–600000 milliseconds). Set `LIGHTHOUSE_SAVE_TRACE=1` when a Chrome trace is needed; trace files can be large.

The employee portrait regression compares loaded image dimensions, clipping, alignment, names and alt text against the baseline at 390, 700, 1000, 1440 and 1600 pixel viewport widths. It also checks icon geometry and portrait/icon hover states, and verifies a resize within the same layout range retains loaded portraits and their DOM state. This detects framing changes independently of intrinsic image dimensions and source candidate selection.

Marketing service tests start separately on mobile and desktop, compare the first selected service and CMS links against the baseline, select another service, resize across the exact 767/768px breakpoint and within each range, and close/reopen the mobile accordion. A footer test compares hydrated h1/h2 text and notice content with the baseline, checks that the entire notice fits on mobile/desktop with reduced motion, and verifies the normal 50-second linear animation still runs. Blog/News/Blog switching compares the first displayed records, card text, unwrapped backend image URLs/alts, category/article destinations and View All links with the baseline.

A separate portrait check blocks application script downloads while retaining Next's inline streaming replacements. It compares fixed frame/clip geometry at 390 and 1440 pixels before and after scrolling, independently of hydration or Embla. This verifies the narrowly contained photo/spinner boxes reserve their original dimensions; it is not a claim that the entire application works with all JavaScript disabled. The existing SEO check also verifies homepage Ant Design control CSS is present in the server response.

The poster regressions verify zero initial mobile video/poster requests, desktop native and CSS poster behavior, and desktop/mobile/desktop resizing. A separate check blocks application scripts while preserving Next streaming, compares video/banner dimensions with the baseline at 390, 639, 640 and 1440 pixels, and confirms the desktop CSS poster is available before hydration. It also compares rendered poster crops at the desktop widths, with a small rasterization tolerance and a non-flat-image check: correct CSS and a successful request alone do not prove a photo is visible behind an empty video surface.

On Windows with Next 14, the existing SEO test also checks the production response includes font preloads (HTML elements or an HTTP Link header) and that their generated URLs return 200. It does not hardcode generated font hashes. Both compatibility hooks are restricted to the verified Next 14.2.35 version. The font repair has focused fixtures for platform/version guards, loader path normalization, native app keys, preserved existing entries, font filtering/deduplication and synchronized server/edge manifests. Run them separately from timed Lighthouse measurements:

```powershell
node --test --test-isolation=none tests/next-font-manifest-compat.test.mjs tests/homepage-client-manifest.test.mjs
```

These two suites contain 16 cases. The homepage manifest fixtures verify the complete initial dependency graph, module ownership, preserved IDs/async exports/CSS/server maps, unrelated-route and malformed-output handling, version guards and generated-asset repair. The `--test-isolation=none` flag works with the current Node 24 environment when sandbox permissions prevent the test runner from spawning a child process; in an ordinary environment, omit that flag and retain both test filenames.

Do not run builds, other browser tests or simultaneous Lighthouse runs during timed measurements. Keep all individual values and report their range as well as the median when variation is substantial. `LIGHTHOUSE_RESUME=1` retains existing reports for the chosen label after a harness interruption; use it only when the app, settings and test environment are unchanged. Use a new `AUDIT_LABEL` for a new experiment.
