# W3Era Static Migration Audit

**Source Project (Untouched):** `frontend_w3era`
**Target Static Project:** `frontend_w3era_static`
**Framework:** Next.js `16.4.6` (Turbopack) · React `19.3.0` · TypeScript `^5` · Tailwind CSS `^4.3.3`
**Audit Date:** 2026-12-02

---

## 1. Original Architecture & Uncommitted Changes Preserved

Before creating `frontend_w3era_static`, the working tree of `frontend_w3era` was audited including all committed and uncommitted work:
- `src/components/Pages/FooterPage.tsx` (Jaipur Hawa Mahal & US office circular badge updates + `public/footer/jaipur-hawa-mahal.jpg`, `public/footer/us-office-badge.svg`)
- `src/app/v2/` & `src/components/v2/` (V2 homepage, `HeroProposalFormV2`, `WrankerShowcaseV2`, `CaseStudiesV2`)
- `src/components/Pages/seo-service-page.tsx` & `src/components/Pages/SeoServicesRedesign/` (11-section `/seo/services/` redesign)

All of these were preserved verbatim in `frontend_w3era_static`.

---

## 2. Runtime Server Dependencies Audited & Migrated

| Original Pattern | Location(s) | Migration Action |
|---|---|---|
| `proxy.ts` (Next.js 16 middleware/proxy) | `src/proxy.ts` | Archived to `docs/legacy-proxy.ts`. Runtime redirects & security headers must be configured on the static host (Nginx / Cloudflare / Vercel / Netlify). |
| `headers()` & geo-IP currency detection | `src/lib/service-package.ts` | Removed `await headers()`. Static pages are pre-rendered with API default / `USD` fallback currency while preserving `pagetype`, `data`, and `currency`. |
| `'use server'` data helpers | `src/app/action.ts`, `src/app/fetchData.ts` | Removed `'use server'`. Migrated to read build-time JSON snapshots via `src/lib/static-data.ts` (`readStaticMeta`, `getStaticEndpoint`). |
| `unstable_cache` | `src/lib/basic-details.ts` | Replaced with `getStaticEndpoint("basic-details/")`. |
| `cache: 'no-store'` / `revalidate = 0` | `page.tsx` files, `not-found.tsx`, `lib/blog.ts`, `service-package-request.ts` | Replaced with `getStaticEndpoint(...)` or `cache: 'force-cache'` + `export const dynamic = 'force-static'`. |
| `POST /next/sitemap` route handler | `src/app/next/sitemap/route.ts` | Removed from static app (`POST` route handlers are unsupported in `output: 'export'`). Sitemaps are served from `public/*sitemap*.xml` into `out/`. |
| Dynamic `GET` RSS feed handlers | `blog/feed`, `blog/[next]/[slug]/feed`, `news/feed`, `news/[next]/[slug]/feed`, `service/feed/[serviceId]` | Added `export const dynamic = 'force-static'` and `generateStaticParams()` (with `req.url` replaced by route `params`). |
| `next.config.mjs` `rewrites` / `redirects` | `next.config.mjs` | Removed runtime `rewrites`/`redirects`; added `output: 'export'` and `images: { unoptimized: true }`. |
| `searchParams` in `blog/page.tsx` & `news/page.tsx` | `src/app/(blogs)/blog/page.tsx`, `src/app/(news)/news/page.tsx` | Removed runtime `searchParams` dependency; pagination is served statically via `/blog/page/[pageNumber]/`. |

---

## 3. API Dependencies Classification

### A. Build-Time Snapshot Data (`scripts/generate-static-data.mjs`)
Fetched at build time into `src/data/static-cache/` (`1,115` endpoint payloads + `1,250` metadata entries):
- `home/`, `about/`, `career/`, `other/career/`, `contact-page/`, `other/*`, `seo-industry/`, `quick-link/*`, `clutch/`, `location/seo-company/`, `basic-details/`
- `service-package/<slug>/` for all 82 published service/package/location pages
- `blog-data/`, `blogs/?page=N`, `blogs/?category=...`, `blog-details/...`
- `news-data/`, `news/?page=1`, `news-details/...`
- `case-study/`, `case-study/<slug>/`, `tools/`, `tools/<slug>/`, `author-details/<slug>/`, `seo-industry/<id>/`
- `meta-data/` (`POST { slug }`) for SEO titles, descriptions, Open Graph, canonicals, and JSON-LD scripts.

### B. Client-Side External Integrations (Preserved)
- **HubSpot Forms API** (`api.hsforms.com/submissions/v3/integration/submit/20095080/...`) in `HeroProposalFormV2`, `Form.tsx`, `WriteForUsForm.tsx`, `QuoteForm`
- **Google reCAPTCHA** (`src/util/recaptcha.ts`)
- **WRanker external links** (`dashboard.wranker.com`, `wranker.com`)
- **UI interactions**: interactive tabs, FAQ accordions, case-study switchers, carousels, mobile drawers, video modals.

### C. Backend-Dependent Features Requiring Runtime Server/API
1. **Newsletter Unsubscribe (`/newsletter/unsubscribe/[email]/[token]/`)**: Path-based dynamic tokens cannot be enumerated at build time; requires either a static query-parameter URL (`/newsletter/unsubscribe/?email=...&token=...`) or host rewrite to client handler calling `BASE_URL/unsubscribe/...`.
2. **Site Search (`SearchComponent.tsx`) & Newsletter Subscription (`BlogDetailPage.tsx`) & Website SEO Analyzer (`ToolInnerPage.tsx`)**: Execute client-side HTTP calls to `https://www.w3era.com/api/...` (works only if CORS and backend API remain live).
3. **IP-Based Dynamic Currency Switching (`INR` vs `USD`)**: Originally used Nginx `X-Forwarded-For` + SSR `headers()`. Static HTML embeds a single build-time currency (`USD` fallback / API default).
4. **301 Redirects & Sitemap Webhook (`proxy.ts`, `next.config.mjs` redirects, `POST /next/sitemap`)**: Must be handled by CDN/web-server rules and CI rebuilds.
