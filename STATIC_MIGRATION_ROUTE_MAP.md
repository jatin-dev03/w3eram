# W3Era Static Migration Route Map

**Generated Static Output Directory:** `out/`
**Total Pre-Rendered Pages (`next build`):** `1,137` (`○ Static` + `● SSG`)
**Total HTML Files in `out/`:** `1,095`

| Original Route Pattern | Static Output Route | Data Source | Generation Strategy | Verification |
|---|---|---|---|---|
| `/` | `out/index.html` | `home/`, `meta-data/` | Static (`○`) via `getStaticEndpoint` | HTTP `200`, `0` overflow |
| `/v2/` | `out/v2/index.html` | `home/`, `basic-details/` | Static (`○`) via `getStaticEndpoint` | HTTP `200`, `0` broken images |
| `/seo/services/` | `out/seo/services/index.html` | `service-package/seo/services/`, `clutch/`, `quick-link/`, `location/` | SSG (`●`) via `generateStaticParams` | HTTP `200`, 11-section redesign, `0` broken images |
| `(service)/[...id]` (82 paths) | `out/<slug>/index.html` | `service-package/<slug>/` | SSG (`●`) via `generateStaticParams` | Verified `/seo/company/` (`200`) |
| `/blog/` | `out/blog/index.html` | `blogs/?page=1`, `meta-data/` | Static (`○`) | HTTP `200` |
| `/blog/page/[pageNumber]/` (40 pages) | `out/blog/page/<n>/index.html` | `blogs/?page=<n>` | SSG (`●`) via `generateStaticParams` | Build passed |
| `/blog/[...id]/` (674 paths) | `out/blog/<cat>/<slug>/index.html` | `blog-details/...`, `blogs/?category=...` | SSG (`●`) via `generateStaticParams` | Verified `/blog/seo/10x2-limitations-google-might-not-aware/` (`200`) |
| `/authors/[slug]/` (6 paths) | `out/authors/<slug>/index.html` | `author-details/<slug>/` | SSG (`●`) via `generateStaticParams` | Build passed |
| `/news/` & `/news/[...id]/` (136 paths) | `out/news/.../index.html` | `news-details/...`, `news/?page=1` | Static + SSG (`○` / `●`) | Build passed |
| `/case-studies/` & `[DetailPage]` (41 paths) | `out/case-studies/<slug>/index.html` | `case-study/`, `case-study/<slug>/` | Static + SSG (`○` / `●`) | Verified `/case-studies/` & `/case-studies/club-first-robotics/` (`200`) |
| `/seo-tools/` & `[id]` (52 paths) | `out/seo-tools/<slug>/index.html` | `tools/`, `tools/<slug>/` | Static + SSG (`○` / `●`) | Verified `/seo-tools/` & `/seo-tools/domain-authority-checker/` (`200`) |
| `/seo-by-industry/` & `[id]` (17 paths) | `out/seo-by-industry/<id>/index.html` | `seo-industry/`, `seo-industry/<id>/` | Static + SSG (`○` / `●`) | Build passed |
| `/portfolio/` & `[id]` (5 paths) | `out/portfolio/<id>/index.html` | `portfolio/` | Static + SSG (`○` / `●`) | Build passed |
| `/about-us/`, `/career/`, `/contact-us/`, `/faq/`, `/our-client-list/`, `/reviews/`, `/testimonials/`, `/privacy-policy/`, `/terms-conditions/`, `/refund-policy/`, `/sitemap/`, `/seo/`, `/local-seo/services/`, `/web-development-services/`, `/write-for-us/` | `out/<route>/index.html` | Static-cache endpoints | Static (`○`) | Verified `/contact-us/` (`200`) |
| RSS Feeds (`/blog/feed`, `/news/feed`, `/service/feed/seo`, post feeds) | `out/**/feed` | `blog-data/`, `news-data/`, `service-data/` | Static (`force-static`) | Build passed |
| `/sitemap.xml`, `/*-sitemap.xml`, `/robots.txt` | `out/sitemap.xml`, `out/robots.txt` | `public/` static files | Copied directly to `out/` | HTTP `200` |
| `/_not-found` / 404 | `out/404.html` | Static fallback | Static (`○`) | HTTP `404` on unknown path |
| `/mentions/[...id]` & `/seo-by-industry/[id]/[nonId]` | Underscored (`_id`, `_nonId`) | `0` published slugs in sitemaps/API | Excluded from static export (no published routes) | Documented |
