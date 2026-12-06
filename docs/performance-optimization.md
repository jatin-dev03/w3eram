# Homepage performance implementation and verification

This change reduces initial downloads, JavaScript, and offscreen work while keeping the homepage content and layout. The baseline and updated homepage retain all **133 employee profiles**, their names, designations, and image alt text. No SEO sections, headings, links, or employee records were removed to improve a score. Comparisons should use the same CMS snapshot because production content can change independently of the code.

**3 October 2026 update:** employee photo selection is fully backend-controlled again. The 17 local WebP overrides, their mapping and generation script/command have been removed at the user's request. The 2 October timings below are historical measurements with those local copies enabled; they do not describe this revision. See [backend photo optimization and release steps](employee-image-optimization.md).

## Implemented behavior

| Area | Implementation | Preservation and maintenance |
| --- | --- | --- |
| Employee photos | The manual `new Image()` preloader remains removed. Native lazy loading and Next Image display the backend-provided `employee.image` URL without a local mapping. Fixed 208-pixel intrinsic dimensions produce two density candidates for optimizable raster images; CSS retains the existing 128–208-pixel responsive frames. SVGs use their source URLs directly. | Employee records, names, alt text, responsive framing and original CMS media remain intact. Missing or failed images use the existing generic placeholder; its own failure terminates without retrying. Changed backend URLs reset the component's loading/error state. Cached images clear their loading state. |
| Carousel initialization | Employee, client-logo, and award carousels keep their complete HTML in the server response. Their Embla ref is attached only when the viewport approaches within 300 pixels. | Delaying the ref is intentional: Embla still measures slides when initialized with `active: false`. Keep the observer ref attached so initialization can occur. Browsers without IntersectionObserver initialize normally. |
| Autoplay and animation | Carousel autoplay pauses outside the viewport or while the tab is hidden. Visibility guards are reapplied after plugin restarts and `reInit`. Employee entrance animations and loading spinners run only on the active visible slide. | Existing delays and interaction-stop behavior are retained. A user stop in the banner is not undone by scrolling away and back. Employee entrance/spinner animation respects reduced-motion preferences. |
| Banner video | Mobile widths below the existing 640-pixel breakpoint receive no video `src`. Desktop attaches the existing source when visible; offscreen or hidden-tab video pauses. | Existing desktop video, poster, banner dimensions, text, CTAs, and mobile background remain. Resizing back to mobile pauses and removes the source. A rejected autoplay request retains the poster. |
| Banner card entrance | CSS animates the original 30-pixel horizontal entrance and opacity over 0.3 seconds, with the existing 0.1-second stagger per card. | Text, card dimensions, hover styles and carousel controls remain. Reduced-motion users see the content without the entrance animation. This animation no longer needs a JavaScript controller for each card. |
| Static content | Marketing derives its content directly from props. Marketing, Choose, and the experience section no longer require their own client boundary. BelowFold imports static sections directly. | Complete text and section order are retained. Marketing content is now available before hydration. Interactive children retain their required client behavior. |
| External links | One initial document scan is followed by processing only inserted subtrees and changed `href` attributes. | The domain exclusion list and `nofollow`/`noreferrer` rules are unchanged; existing `rel` tokens remain. The observer ignores its own `rel` writes. |
| Homepage SEO | Homepage JSON-LD uses a native server-rendered `script` with `<` escaped as `\u003c`. The homepage canonical is emitted through server metadata. | The existing schema content is retained. The global client canonical skips `/` to avoid duplicates; other routes retain their previous canonical behavior. |
| CMS fetching | As of 5 October 2026, the homepage `home/` API fetch again uses `cache: 'no-store'`, restoring the original per-request behavior. | The homepage's 60-second revalidation and `home` cache tag have been removed. Existing metadata/basic-details caches and other routes are unchanged. |
| Analytics | As of 6 October, both `GTM-WJW2WL3` and the explicit `G-SQ89MG760K` loader/configuration are retained. Both Google loaders use `afterInteractive`; the shared dataLayer/gtag queue, linker settings, developer setting and Facebook pixel remain. | This restores the original direct GA4 integration rather than depending on externally managed GTM settings. The application initializes each integration once; duplication inside the published container still requires GTM Preview/GA4 DebugView verification. No tracking IDs are disabled. |
| Bundles | The custom shared `splitChunks` override was removed in favor of Next.js defaults. | Production build output reported homepage First Load JS falling from **462 kB to 344 kB**. This build statistic is not a timing measurement or a field Core Web Vitals result. |

There is no frontend employee-photo regeneration step. The backend should publish optimized derivatives and return their URLs through the existing `image` field. Version the URL when a photo changes to avoid stale image caches. [Backend photo optimization](employee-image-optimization.md) explains dimensions, encoding, upload validation, rollout and rollback. The source SVGs remain large until that backend work is completed.

## Cache freshness

The homepage fetches its main `home/` API data on each server request without Next.js data caching. There is no 60-second revalidation interval for this fetch. Already open pages do not automatically refresh when the CMS changes, and upstream API/CDN caches can still affect the returned data.

This restores an API round trip for each homepage request, so backend latency and availability can affect page loading. The existing metadata/basic-details caches and image-cache behavior are unchanged. Historical measurements below used the earlier cached homepage and must not be treated as timings for this revision. No automatic browser refresh or CMS publishing webhook is added.

## Local verification

### Tracking preservation: 6 October 2026

At the user's request, `src/app/layout.tsx` again explicitly loads `gtag.js?id=G-SQ89MG760K` and queues `gtag('js', new Date())` plus `gtag('config', 'G-SQ89MG760K')`. `GTM-WJW2WL3`, the shared dataLayer/gtag objects, existing queued events, linker/developer settings, GTM noscript fallback and Facebook pixel remain. GTM startup still precedes the explicit GA4 configuration. Both Google integrations use `afterInteractive`, with stable Next Script IDs and no interaction/scroll timer; visible content and SEO markup were not changed.

The isolated [production build](../.performance/oct6-tracking-build-final.log) passed compilation, type checking and lint with existing repository warnings. SEO, mobile menu/video and desktop menu tests passed in [the initial targeted run](../.performance/oct6-tracking-tests.log). Its analytics test reached navigation but timed out because the test selector omitted Next's trailing slash. After correcting only that selector, the [analytics/navigation recheck](../.performance/oct6-tracking-recheck.log) passed. It verifies one application loader per Google ID, one explicit GA4 config, preserved settings/objects, Facebook initialization and no repeated bootstrap across client navigation. No production analytics events or form submissions were sent.

A read-only fetch of the public GTM script on 6 October confirmed a Google tag for `G-SQ89MG760K` and existing contact/quote event tags. These were not changed. Consequently this restoration preserves the original direct integration but **does not establish duplicate-free live tracking**: coordinate the configuration owner and verify page views/conversions with GTM Preview and GA4 DebugView before release. Google recommends calling `config` only once per Google tag ([official guidance](https://developers.google.com/tag-platform/gtagjs/configure)). The earlier performance figures below describe the earlier revision with third parties blocked, not a new performance measurement with both live integrations. Nothing was deployed or pushed by this change.

### Frontend continuation: 5 October 2026

This revision retains backend-controlled employee image URLs and the homepage's `cache: 'no-store'` fetch. It adds no local photo overrides, artificial content timers, or new analytics endpoint. The final production build, fresh server-rendered SEO comparison, 16 fixture cases and all 23 browser regression cases passed as described below. No Core Web Vitals pass is claimed.

| Change | Scope and preservation |
| --- | --- |
| Employee rendering | Responsive state changes only at 640, 768, 1024, 1280 and 1500 pixels. Employee records, groups and cards are memoized; desktop grouping still initializes immediately. Removing a redundant portrait wrapper and icon wrapper saves two elements per profile, or 266 for the current 133 profiles. Backend URLs, lazy loading, bounded fallback, image dimensions and alt text remain. |
| Portrait containment | `content-visibility: auto` applies only to the existing absolute portrait clipping box, under `@supports`. Its insets and fixed responsive frame determine its dimensions. Names, icons, cards and carousel measurement boxes remain outside containment; there are no estimated section heights. The scroll, responsive framing and hover comparisons passed. |
| Footer and headings | The footer notice uses the existing 50-second linear movement through CSS. Reduced-motion users receive a static, wrapping notice. The Proven Results heading is derived directly instead of appearing after a state-setting effect; its displayed wording and case-study controls remain. |
| Viewport detection | Marketing tabs use a `matchMedia` change subscription at the existing 768-pixel boundary, avoiding a synchronous `innerWidth` read during hydration. Default selection, choosing another service and resizing are compared against the baseline. |
| Below-fold data and image priority | Only the homepage passes `prioritizeFirstImage={false}` to Technique2; other callers retain the original default. Blog/news props contain the first three records and every field rendered by those cards, matching the existing tab limit. Browser comparisons passed for both tabs and their image/link destinations. |
| Responsive video poster | The hidden desktop video no longer downloads its 85 KB poster on mobile. The same poster remains a desktop-only CSS background before hydration or with JavaScript disabled; the existing desktop effect also restores its native poster. Video source, dimensions, playback and the 640-pixel breakpoint are retained. |
| Homepage Ant Design CSS | A homepage-only `HomeStyleRegistry` extracts existing control styles into the server response, with a per-render cache and support for later streamed styles. `@ant-design/cssinjs` 1.21.1 is now declared directly because it is imported directly; that exact version was already in the dependency tree. No resolved package versions were upgraded. |
| Windows font compatibility | The build hook runs only on Windows production client builds with the verified Next 14.2.35 version and its existing font plugin. It normalizes loader-request separators, reads actual emitted font assets and adds only missing app entries. Existing entries, native Windows app keys, and synchronized server JSON/edge JavaScript formats are retained. Generated font hashes are never hardcoded. |
| Homepage client-manifest compatibility | The second build hook is restricted to production client builds on the verified Next 14.2.35 version. It repairs only service-route references whose module IDs are proven to exist in the homepage's initial chunk graph, reusing a genuine complete homepage dependency list. It retains module IDs, exports, async flags, CSS and server/edge mappings; other route manifests remain untouched. Unknown output is left unchanged. |

The compatibility modules are [font manifest repair](../scripts/next-font-manifest-compat.mjs) and [homepage client-reference repair](../scripts/homepage-client-manifest-compat.mjs), registered in `next.config.mjs`. Neither edits `node_modules`. After a Next upgrade, remove the respective hook/module once an **unmodified** build emits the expected Windows font preloads and the homepage no longer loads the unrelated service entry through shared client references. Confirm representative routes still work; do not carry these version-specific repairs forward without reviewing their guards.

Run the **16 focused fixture cases** separately from browser measurements:

```powershell
node --test --test-isolation=none tests/next-font-manifest-compat.test.mjs tests/homepage-client-manifest.test.mjs
```

Verification completed on 5 October:

- The final production build passed compilation, TypeScript and lint checks, with existing repository warnings retained in [the build log](../.performance/oct5-target-build7.log). A source-hash check confirmed 309 application/configuration files match the isolated tested snapshot.
- The final [fresh SSR comparison](../.performance/oct5-final7-audit/ssr-comparison.json) passed: matching title, metadata and schemas, with no missing headings, links, employees or words. The extractor excludes only Next's internal `next-size-adjust` rendering marker from metadata; actual SEO metadata is compared exactly.
- All **16 compatibility fixture cases passed**. The [full browser regression run](../.performance/oct5-release-tests.log) passed **23/23 tests**, covering backend image updates/failures, employee geometry/hover, controls, carousels and four representative routes. After the final poster correction, all **3 affected banner tests passed again**, including the new rendered-pixel comparison, in [the focused final run](../.performance/oct5-final7-poster-tests.log). These used the isolated baseline on port 3110 and updated production build on port 3111.

Earlier failures remain recorded. The initial browser run passed 20 cases; its two fixtures were corrected to accommodate existing FAQ text concatenation (`EngineMarketing`) and to bring an offscreen fallback into view before checking paint. The next full run passed 21 cases and exposed a hover synchronization race. The framing test now waits for fonts and hovers the fixed outer frame while polling completed geometry; its strict 8-pixel resting offset, zero-pixel hover offset, icon position and image scale checks remain. The focused rerun passed all five viewport widths for both builds. Logs are retained in [the initial run](../.performance/oct5-regression-tests.log), [the final full run](../.performance/oct5-final-regression-tests.log) and [the hover rerun](../.performance/oct5-hover-recheck.log), alongside their test artifacts.

Visual review caught an additional issue after the 23-test run: a poster background on the empty video element could be covered by its native blank surface with JavaScript disabled. The final correction moves that same background onto the existing banner container and hides only the video paint until its native poster attaches; its dimensions remain reserved. The test now compares actual desktop poster pixels at 640 and 1440 pixels, in addition to exact geometry and mobile network checks. A separate [probe](../.performance/oct5-final7-audit/poster-probe.json) and screenshots confirm desktop appearance with JavaScript disabled and with autoplay denied. The rejected build-6 probe and screenshots remain in `.performance/oct5-release-audit`; its timings are not the final-build results.

Final mobile/desktop page, employee and poster screenshots were reviewed. Layout, content and photo framing match; video/carousel frames can differ during normal autoplay. The final [browser audit](../.performance/oct5-final7-audit/summary.json) found no page exceptions or HTTP errors and passed both SSR and hydrated SEO comparisons at both viewports, retaining all 133 employee profiles. Mobile initial transfer fell from 943,712 to 866,200 bytes in that separate unthrottled audit; desktop transfer was approximately unchanged. Initial mobile video requests remained zero. These unthrottled observations are not Lighthouse TBT or field INP. All checks used isolated local build artifacts. Nothing was deployed.

A native employee-SVG-icon experiment did not establish a reliable performance improvement and was removed. Icons and portraits retain their existing Next Image behavior and backend source URLs. Initial JavaScript requests decreased from 38 to 34 after repairing shared manifest references. Server-rendered Ant Design CSS increases HTML transfer size (about 14 KB in the matched browser-throttled captures); this is an explicit tradeoff for avoiding late style insertion, not a claim that every response became smaller.

Final build-7 measurements use Lighthouse 13.5 and Chrome 154 against production Next 14.2.35, with fresh Chrome profiles and tracking/reCAPTCHA blocked. Each cell below is the median of three runs. The baseline is independently built from `d2e044c` with the incoming homepage `no-store` change and backend-controlled images. Baseline cohorts were recorded earlier in this same session; final target cohorts were repeated after the last code change. No builds or other browser tests ran concurrently with the final measurements. The two throttling methods are intentionally reported separately.

| Metric | Baseline simulated | Final simulated | Baseline browser-throttled | Final browser-throttled |
| --- | ---: | ---: | ---: | ---: |
| TBT | 185 ms | **56 ms** | 758 ms | **405 ms** |
| LCP | 5.933 s | **5.209 s** | 2.446 s | **2.649 s** |
| CLS | 0.0671 | **0.0117** | 0.0087 | **0.0093** |
| FCP | 1.803 s | **1.507 s** | 2.446 s | **2.649 s** |
| Performance score | 71 | **79** | 76 | **82** |
| SEO score | 100 | **100** | 100 | **100** |

Final simulated TBT was **44.5 / 58.5 / 56.5 ms**, all green; LCP was **5.350 / 5.209 / 5.200 s**, still poor. Final browser-throttled TBT was **360.7 / 404.7 / 592.4 ms**, and LCP was **2.626 / 2.649 / 3.088 s**. Thus blocking improved, but the browser-throttled result is not consistently green and its median LCP is slightly worse than the unchanged baseline. One browser-throttled attempt warned that clearing origin data timed out; it is retained, not discarded. Simulated runs had no warnings. All six final reports completed without a Lighthouse runtime error. Benchmark indices and all individual values are retained to expose machine/run variability.

Reports: [baseline simulated](../.performance/oct5-verified-audit/final-baseline-simulate-lighthouse-summary.json), [baseline browser-throttled](../.performance/oct5-verified-audit/final-baseline-devtools-lighthouse-summary.json), [final simulated](../.performance/oct5-final7-audit/final7-target-simulate-lighthouse-summary.json), [final browser-throttled](../.performance/oct5-final7-audit/final7-target-devtools-lighthouse-summary.json). Individual HTML/JSON reports are beside each summary. Earlier experiments and failed visual/test attempts remain in their separate directories and are not combined with final-build medians.

The **full Core Web Vitals target is not achieved or certified**. The LCP element is the visible banner description, not an employee photo. Saved traces show substantial page-wide style/layout and client hydration work. Lighthouse simulation models additional pre-paint network dependencies, so it must not be presented as the same measurement as actual browser throttling. Remaining work includes reducing the initial client component/dependency graph and layout cost while preserving SSR content, and profiling real delivery/API time with the actual third-party integrations enabled. Do not add arbitrary content delays, remove SEO sections, force fallback fonts, or restore local employee-photo mappings just to change the score. Field INP and the real-user percentile/window still require deployment validation below.

The next source candidates are `src/components/CommonComponent/footer/index.tsx` and `src/components/Pages/FooterPage.tsx`: their static link/content tree could be rendered on the server while preserving the existing interactive contact, subscription and service controls as client components. Employee cards in `src/components/CommonComponent/employees/page.tsx` and the form boundaries in `footer-banner/index.tsx` / `DownNavbar.tsx` are further candidates. These are architectural hypotheses that still require implementation and measurement, not verified fixes; changing a `use client` directive alone is unsafe. Measure the fresh CMS fetch/render path in `src/app/page.tsx` and `layout.tsx` separately, retaining `no-store`, and verify production compression/CDN/HTTP delivery before attributing the remaining LCP to the frontend alone.

For subsequent changes, build the updated source and run the existing baseline/target browser and SEO commands below. The expanded suite checks employee geometry at five widths, hover/icon parity, portrait sizing before application hydration, marketing-tab resizing, Blog/News switching, footer reduced motion, control CSS in SSR, and font preload URLs. Next may send font preloads through an HTTP `Link` header instead of HTML elements; check both. Verify generated font URLs return 200 and inspect homepage script requests after the manifest repair.

Finally, run repeated baseline and target Lighthouse cohorts sequentially with identical throttling, browser conditions, CMS data and tracking controls. Keep every attempt and separate `simulate` from `devtools` results. Avoid concurrent builds/tests during these runs. Record medians, ranges, warnings and remaining bottlenecks before making a performance claim. Real-user LCP/INP/CLS and integration checks still require the deployment validation described below.

Use **Node 22.19 or newer** for the added audit tooling. Verification during this work used **Node 24.16**. The existing Cheerio dependency already requires at least Node 20.18.1; the audit tooling has the higher requirement. Install from the committed lockfile. Chrome is detected at the standard Windows installation path; `CHROME_PATH` can specify another executable. If using Playwright's bundled browser, install it with `npx playwright install chromium`.

From the project root:

```powershell
npm ci
npx tsc --noEmit
npm run lint
npm run build
npm audit --omit=dev
```

Production dependency auditing is tracked separately below; no dependency upgrade is included in the image-source restoration.

The full `test:performance` suite requires **both** an unchanged baseline production server on port 3100 and the updated production server on port 3101. Prepare the baseline from the prior code in a separate checkout with its own installed dependencies and production build; do not rebuild it using the updated source. In a terminal opened in that baseline checkout, run:

```powershell
npm run start -- -p 3100
```

In a separate terminal opened in the updated project, start its production build:

```powershell
npm run start -- -p 3101
```

Use another terminal for the browser regression suite and controlled audits:

```powershell
$env:TARGET_URL = 'http://localhost:3101'
$env:BASELINE_URL = 'http://localhost:3100'
npm run test:performance
node scripts/seo-audit.mjs
$env:AUDIT_URL = 'http://localhost:3101'
$env:AUDIT_LABEL = 'target'
npm run audit:performance
$env:LIGHTHOUSE_RUNS = '3'
npm run audit:lighthouse
```

Artifacts are written to `.performance/audit/` unless `AUDIT_OUTPUT_DIR` is supplied. Keep these environment variables in the audit terminal. The browser audit records screenshots, server/hydrated SEO inventories, requests, failures, and observed performance entries. For a before/after comparison, run a saved baseline in a separate checkout/process on port 3100 and the updated build on 3101, leave `AUDIT_URL` unset, and run `npm run audit:performance`. `BASELINE_URL` and `TARGET_URL` override those ports. Avoid comparing builds against different CMS content or browser settings.

`node scripts/seo-audit.mjs` makes only HTTP GET requests for the two complete pages, retains their raw HTML and extracted inventories, and produces the latest [SSR comparison](../.performance/audit/ssr-comparison.json). Use that report for the fresh server-response comparison rather than an earlier browser-audit `summary.json`. Its extractor resolves explicit React stream replacements without executing scripts, separates text nodes, and permits a previously empty link label to gain meaningful text at the same destination. The current recorded comparison passes with no missing existing metadata, headings, links, employees, schemas, or words. See the [testing instructions](../tests/README.md) for environment options, representative route checks, and measurement limits.

Completed verification on **2 October 2026** includes the full production build, including its lint and TypeScript checks, and **14/14 passing browser regression tests**. The employee framing test compares four viewport widths (390, 700, 1000 and 1440 pixels). Fresh server HTML and hydrated mobile/desktop comparisons retain the metadata, schemas, headings, links, text and all 133 employee profiles. Shared components were also checked on `/meet-our-team/`, `/about-us/`, `/sem/services/` and `/contact-us/`.

Mobile and desktop screenshots were reviewed for layout and content preservation. This is a layout review, not a pixel-identical screenshot claim: desktop video and carousel autoplay can legitimately display different frames between captures. There were no browser exceptions or HTTP errors in the final browser audit. Three optional desktop Next.js prefetches were cancelled; navigation tests passed. Mobile banner video requests remained zero. Final artifacts are in [`.performance/final-audit/`](../.performance/final-audit/), including the [SSR comparison](../.performance/final-audit/ssr-comparison.json).

The browser suite covers server-rendered SEO/schema/canonical content, employee presence, link processing, analytics bootstrap ownership, image fallbacks, mobile video requests, and carousel behavior. Review screenshots at mobile and desktop sizes after subsequent changes, especially menus, employee framing, section heights, forms, and responsive video transitions.

The browser audit is unthrottled; its accumulated long-task excess is **not Lighthouse TBT**. The Lighthouse script defaults to simulated mobile throttling and fresh browser profiles, records every run and the median, and exits nonzero if any run fails. `LIGHTHOUSE_THROTTLING_METHOD=devtools` selects a separate diagnostic with actual browser throttling. Use a new label for each experiment; results from different methods must not be combined. Neither script measures field INP.

Both audit paths suppress third-party tracking/reCAPTCHA traffic; the browser suite also intercepts non-read requests so test visits do not submit leads. These controlled results isolate application behavior. They do not prove real conversion tracking, consent behavior, reCAPTCHA operation, or live third-party performance. Before release, verify those integrations on staging with its approved test data and analytics tooling. Check that each intended page view/conversion fires once to the expected GA property. The 6 October restoration retains direct GA4 plus GTM: if the container also initializes the same GA4 destination, coordinate a single configuration owner in that container before claiming duplicate-free production tracking. Do not suppress page views or remove either integration based solely on local stubbed tests.

## Backend image flow verification: 3 October 2026

The production build passed compilation, TypeScript and lint checks with existing repository warnings. All **17 regression cases were verified across the full run and targeted reruns**. These include matching every homepage employee image to the backend `home/` API, no local photo URLs in SSR, lazy loading, successful and failed generic placeholders, an updated image URL, portrait framing at four widths, carousel/menu/form behavior, and the four representative routes.

The initial suite passed 15 cases; its changed-URL fixture assumed a direct SVG URL while the first employee used a raster image through Next Image, and the unchanged baseline `/meet-our-team/` request timed out. The fixture now handles encoded Next Image URLs with either trailing-slash convention. The team-route rerun passed, and the final four image-source tests all passed. Logs are retained in `.performance/backend-images-tests.log`, `.performance/backend-images-recheck.log` and `.performance/backend-images-source-tests.log`; earlier failures are not discarded.

The first homepage SEO comparison encountered an older blog entry in the saved baseline's cached HTML. After its normal revalidation, the [fresh comparison](../.performance/backend-images-audit-revalidated/ssr-comparison.json) passed: same title, metadata and schemas; no missing headings, links, employees or words. The saved baseline is the production build from commit `c9fa4b5`, retained independently in `.performance/backend-images-baseline` with its old optimized assets. Those ignored test artifacts are not part of the frontend deployment.

No new Lighthouse score or transfer-size improvement is claimed for this restoration. The backend originals are again the source; their byte-size reduction requires the backend work described in the [employee image guide](employee-image-optimization.md). No backend data, dependency versions, Git history, or deployment was changed.

## Recorded results: 2 October 2026

**Historical only:** both builds in this section used the now-removed local employee-photo overrides. These timings and payload figures must not be presented as measurements of the backend-only image revision.

The current baseline is commit `cdafab368a60d4358f7eddfe17b3e472f3480f3f`, built independently in `.performance/resume-baseline` and served on port 3100. It already contains the earlier photo, carousel, SEO, caching and bundle improvements described above, plus the subsequent UI changes. The updated build on port 3101 adds compact portrait source candidates and CSS banner card entrances. These measurements describe this continuation, not the entire improvement from the original PageSpeed report.

Chrome ran each measurement sequentially with a fresh profile, on local Windows production builds using Node 24.16 and Lighthouse 13.5.0. No build or other browser suite ran during this cohort. Tracking/reCAPTCHA were blocked identically in both builds. All six simulated runs and the separate browser-throttled diagnostic completed without runtime errors or Lighthouse warnings. None were discarded.

| Simulated mobile run | Performance | LCP (seconds) | TBT (ms) | CLS |
| --- | ---: | ---: | ---: | ---: |
| Baseline 1 | 47 | 7.306 | 150.0 | 0.77597 |
| Baseline 2 | 68 | 7.319 | 236.5 | 0.00565 |
| Baseline 3 | 70 | 5.745 | 343.5 | 0.01082 |
| Updated 1 | 79 | 4.640 | 180.0 | 0.06706 |
| Updated 2 | 73 | 5.726 | 233.0 | 0.06706 |
| Updated 3 | 75 | 5.536 | 198.5 | 0.01082 |

| Median across each set of three | Current baseline | Updated |
| --- | ---: | ---: |
| Performance score | 68 | 75 |
| LCP | 7.306 s | 5.536 s |
| TBT | 236.5 ms | 198.5 ms |
| CLS | 0.01082 | 0.06706 |
| FCP | 1.817 s | 1.662 s |
| Transferred resource bytes | 1,245,016 | 1,233,358 |

The updated simulated TBT range is **180–233 ms**, so not every run meets the 200 ms lab target. Updated LCP remains above the 2.5-second good threshold in every simulated run. Updated CLS stays below 0.1, although its median is higher than the baseline median. The baseline's large CLS outlier is retained in the table. These small cohorts vary substantially and do not establish a guaranteed production improvement. Lighthouse SEO was **100** in every final run; the separate content comparisons are stronger evidence of preservation than this checklist score alone.

The separate **one-run `devtools` diagnostic** on the updated build measured **LCP 2.513 s, TBT 1,224.5 ms, CLS 0.00869, performance 70**. This is not a three-run median and is not directly comparable with simulated values. It still shows substantial main-thread blocking under actual browser throttling. A Core Web Vitals pass is **not confirmed** by these results; field INP was not measured.

In that diagnostic, the main stylesheet completed at 1.689 seconds, followed by a 778 ms main-document task containing approximately 706 ms of style/layout work before the first paint. The page had 3,433 DOM elements. Later long tasks included client runtime/hydration, the shared animation/UI bundle and a service-route bundle. These identify layout, hydration and route prefetch evaluation as the next profiling targets; they do not establish that removing content, delaying all hydration or changing caching would be safe. The font completed after LCP in this run, so font preloading is not demonstrated to fix this particular delay.

Fresh saved homepage HTML decreased from **960,717 to 710,080 uncompressed bytes (26.1%)**. The cumulative image `srcset` attribute length fell from **296,022 to 61,004 characters**, without dropping any image or employee record. Network savings are smaller because compression already handles repeated markup. The browser audit observed slightly lower completed initial resource bytes on both mobile and desktop; it does not measure the full cost of scrolling through every portrait on every device.

Raw summaries: [baseline simulated](../.performance/final-audit/final-baseline-lighthouse-summary.json), [updated simulated](../.performance/final-audit/final-target-lighthouse-summary.json), [updated browser-throttled diagnostic](../.performance/final-audit/final-target-devtools-lighthouse-summary.json). Individual HTML/JSON reports, inventories and screenshots are retained beside them. These local artifacts are ignored by Git; copy them with a review handoff if needed.

## Deployment and ongoing checks

Deploy a fresh build of the reviewed code and assets using the normal staging/release process, and invalidate old cached HTML that refers to removed local photos. There is no employee-photo manifest to deploy. Repeat production-build browser checks on staging, verify metadata/schema in the raw HTML, and confirm navigation and forms work. Compare the actual CMS content, headings, destinations, and employee count to the recorded snapshot. Check both a cold and warmed image/cache visit and a new homepage request after a CMS update. Retain the preceding release for rollback if a regression appears.

After deployment, monitor real-user LCP, INP, and CLS by route and device through existing RUM or an approved measurement integration. This change does not add a new telemetry endpoint. Passing requires all three metrics at the 75th percentile: **LCP <=2.5 seconds, INP <=200 ms, and CLS <=0.1**, evaluated separately for mobile and desktop. [Google's Core Web Vitals criteria](https://web.dev/articles/vitals)

PageSpeed Insights uses a rolling **28-day** real-user window, updated daily; its assessment changes gradually and needs sufficient traffic. A high Lighthouse score alone does not establish a field pass. [PageSpeed measurement rules](https://developers.google.com/speed/docs/insights/v5/about) Aim for laboratory **TBT <=200 ms** as a separate diagnostic target. [Lighthouse TBT guidance](https://developer.chrome.com/docs/lighthouse/performance/lighthouse-total-blocking-time)

The timings above are controlled local observations, not a guaranteed Core Web Vitals pass. Third-party scripts, production hosting/cache behavior, network conditions, devices, and real interactions still affect the deployed result. The code has not been deployed as part of this work. Before declaring completion of the performance target, repeat measurements on staging with its real delivery stack, profile the remaining LCP/main-thread work, validate integrations, and check real-user data after release.

## Dependency security follow-up

The refreshed production dependency audit on **2 October 2026** reported **14 issues** (1 low, 3 moderate, 9 high, 1 critical), including a critical advisory affecting the unchanged **Next.js 14.2.35** dependency. The earlier 29 September audit reported 13 issues; advisory data has changed. This continuation does not change production dependencies. Performance optimization does not resolve those findings and should not be described as a clean security audit. Run `npm audit --omit=dev` again when preparing a release.

Plan the framework/security upgrade as a separate reviewed change with route, middleware, cache, image, SEO, and integration regression testing. Do not use `npm audit fix --force` as an unreviewed shortcut or silently combine a framework migration with these UI-preserving performance changes.

**5 October 2026 audit:** the refreshed production audit reports **19 issues: 1 low, 3 moderate, 14 high and 1 critical**, with Next.js 14.2.35 still carrying the critical finding. The audit proposes Next.js 16.3.8, a major upgrade requiring separate migration and regression review. The current work only declares the already-installed `@ant-design/cssinjs` 1.21.1 as a direct dependency; no resolved package version changes or vulnerability fixes are claimed. Earlier audit counts above remain historical observations, not the current security status.
