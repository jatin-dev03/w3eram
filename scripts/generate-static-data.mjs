import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";

const BASE_URL = "https://www.w3era.com/api/";
const ROOT_DIR = process.cwd();
const PUBLIC_DIR = path.join(ROOT_DIR, "public");
const CACHE_ROOT = path.join(ROOT_DIR, "src", "data", "static-cache");
const ENDPOINTS_DIR = path.join(CACHE_ROOT, "endpoints");
const META_DIR = path.join(CACHE_ROOT, "meta");

const CONCURRENCY = 16;

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function toCacheFileName(key) {
  const hash = crypto.createHash("sha1").update(key).digest("hex").slice(0, 16);
  const safe = key
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48);
  return `${safe || "root"}__${hash}.json`;
}

function sanitizeHttpUrls(data) {
  if (!data) return data;
  if (typeof data === "string") {
    return data.replace(/http:\/\/(www\.)?w3era\.com/gi, "https://www.w3era.com");
  }
  if (Array.isArray(data)) {
    return data.map(sanitizeHttpUrls);
  }
  if (typeof data === "object") {
    const out = {};
    for (const [k, v] of Object.entries(data)) {
      out[k] = sanitizeHttpUrls(v);
    }
    return out;
  }
  return data;
}

async function fetchJsonWithRetry(url, options = {}, retries = 2) {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const res = await fetch(url, {
        ...options,
        signal: AbortSignal.timeout(30000),
      });
      if (res.status === 404) {
        return { ok: false, status: 404, data: null };
      }
      if (!res.ok) {
        if (attempt === retries) return { ok: false, status: res.status, data: null };
        continue;
      }
      const text = await res.text();
      try {
        return { ok: true, status: res.status, data: sanitizeHttpUrls(JSON.parse(text)) };
      } catch {
        return { ok: false, status: res.status, data: null };
      }
    } catch (err) {
      if (attempt === retries) {
        return { ok: false, status: 0, error: String(err) };
      }
    }
  }
  return { ok: false, status: 0, data: null };
}

async function runPool(items, worker, limit = CONCURRENCY) {
  let idx = 0;
  const results = [];
  async function next() {
    while (idx < items.length) {
      const current = items[idx++];
      results.push(await worker(current));
    }
  }
  const workers = Array.from({ length: Math.min(limit, items.length) }, () => next());
  await Promise.all(workers);
  return results;
}

function collectSitemapPaths() {
  const files = fs
    .readdirSync(PUBLIC_DIR)
    .filter((f) => f.endsWith("sitemap.xml") || f === "sitemap1.xml");
  const urls = new Set();

  for (const file of files) {
    const xml = fs.readFileSync(path.join(PUBLIC_DIR, file), "utf8");
    const matches = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)];
    for (const m of matches) {
      const raw = m[1].trim();
      try {
        const u = new URL(raw);
        let p = u.pathname.replace(/^\/+|\/+$/g, "");
        urls.add(p);
      } catch {
        // ignore invalid URL
      }
    }
  }
  return urls;
}

// Known dedicated static page.tsx routes (must NOT be generated in [...id])
const DEDICATED_ROUTES = new Set([
  "",
  "v2",
  "about-us",
  "about-us/awards",
  "career",
  "life-at-w3era",
  "meet-our-team",
  "portfolio",
  "case-studies",
  "our-client-list",
  "reviews",
  "testimonials",
  "contact-us",
  "get-a-free-quote",
  "get-a-free-strategy-review",
  "get-a-free-seo-audit",
  "website-seo-analyzer",
  "thank-you-content-writing",
  "academy",
  "faq",
  "privacy-policy",
  "refund-policy",
  "request-a-free-seo-analysis",
  "terms-conditions",
  "thank-you",
  "thank-you-for-get-a-free-quote",
  "thank-you-for-get-a-free-strategy-review",
  "blog",
  "news",
  "local-seo/services",
  "seo",
  "seo-by-industry",
  "web-development-services",
  "write-for-us",
  "seo-tools",
  "sitemap",
  "mentions",
  "authors",
]);

async function main() {
  console.log("Generating static data snapshot in src/data/static-cache ...");
  ensureDir(ENDPOINTS_DIR);
  ensureDir(META_DIR);

  const sitemapPaths = collectSitemapPaths();
  console.log(`Discovered ${sitemapPaths.size} unique paths from public/*sitemap*.xml`);

  // 1. Core static page endpoints
  const coreEndpoints = [
    "home/",
    "about/",
    "career/",
    "other/career/",
    "contact-page/",
    "other/privacy-policy/",
    "other/refund-policy/",
    "other/request-a-free-seo-analysis/",
    "other/terms-conditions/",
    "other/thank-you/",
    "other/thank-you-for-get-a-free-quote/",
    "other/thank-you-for-get-a-free-strategy-review/",
    "other/sitemap/",
    "seo-industry/",
    "quick-link/seo-by-industry/",
    "clutch/",
    "location/seo-company/",
    "blog-data/",
    "blogs/?page=1",
    "news-data/",
    "news/?page=1",
    "latest-news/",
    "case-study/",
    "our-clients/",
    "faq/",
    "testimonials/",
    "awards/",
    "web-development/",
    "employee/",
    "tools/",
    "portfolio/",
    "authors/",
    "service-package/local-seo/services/",
    "service-package/seo/",
    "service-package/web-development-services/",
    "service-package/write-for-us/",
  ];

  // Categorize dynamic routes from sitemaps
  const serviceSlugs = new Set(["seo/services", "seo/company"]);
  const blogParamsMap = new Map();
  const authorSlugs = new Set();
  const newsParamsMap = new Map();
  const caseStudySlugs = new Set();
  const toolSlugs = new Set();
  const industryIds = new Set();
  const industryNonIdsMap = new Map();
  const portfolioIds = new Set();
  const mentionParamsMap = new Map();

  for (const p of sitemapPaths) {
    if (!p || DEDICATED_ROUTES.has(p)) continue;
    if (p.endsWith(".xml") || p.endsWith(".txt") || p.startsWith("wp-")) continue;

    const parts = p.split("/");
    if (parts[0] === "blog" && parts.length >= 2 && parts.length <= 3) {
      if (parts[1] !== "page") {
        blogParamsMap.set(p, parts.slice(1));
      }
      continue;
    }
    if (parts[0] === "authors" && parts.length === 2) {
      authorSlugs.add(parts[1]);
      continue;
    }
    if (parts[0] === "news" && parts.length >= 2 && parts.length <= 3) {
      newsParamsMap.set(p, parts.slice(1));
      continue;
    }
    if (parts[0] === "case-studies" && parts.length === 2) {
      caseStudySlugs.add(parts[1]);
      continue;
    }
    if (parts[0] === "seo-tools" && parts.length === 2) {
      toolSlugs.add(parts[1]);
      continue;
    }
    if (parts[0] === "seo-by-industry" && parts.length === 2) {
      industryIds.add(parts[1]);
      continue;
    }
    if (parts[0] === "seo-by-industry" && parts.length === 3) {
      industryNonIdsMap.set(p, { id: parts[1], nonId: parts[2] });
      continue;
    }
    if (parts[0] === "portfolio" && parts.length === 2) {
      portfolioIds.add(parts[1]);
      continue;
    }
    if (parts[0] === "mentions" && parts.length >= 2) {
      mentionParamsMap.set(p, parts.slice(1));
      continue;
    }

    // Otherwise treat as (service)/[...id] dynamic route
    serviceSlugs.add(p);
  }

  // Fetch core endpoints first to also discover blog/case-study/tool/author slugs not in sitemaps
  const endpointSet = new Set(coreEndpoints);
  const metaSlugSet = new Set([
    "/",
    ...DEDICATED_ROUTES,
    ...serviceSlugs,
  ]);

  const failures = [];
  let endpointSuccessCount = 0;

  async function fetchAndSaveEndpoint(endpoint) {
    const clean = endpoint.replace(/^\/+/, "");
    const url = `${BASE_URL}${clean}`;
    const res = await fetchJsonWithRetry(url);
    if (res.ok && res.data !== null) {
      fs.writeFileSync(
        path.join(ENDPOINTS_DIR, toCacheFileName(clean)),
        JSON.stringify(res.data)
      );
      endpointSuccessCount++;
      return res.data;
    } else {
      failures.push({ type: "endpoint", key: clean, status: res.status });
      return null;
    }
  }

  console.log(`Fetching ${endpointSet.size} core endpoints...`);
  await runPool([...endpointSet], fetchAndSaveEndpoint);

  // Enrich slugs from live list endpoints
  try {
    const toolsData = JSON.parse(
      fs.readFileSync(path.join(ENDPOINTS_DIR, toCacheFileName("tools/")), "utf8")
    );
    const toolList = Array.isArray(toolsData) ? toolsData : toolsData?.tools || [];
    for (const t of toolList) {
      const s = (t?.slug_url || t?.slug || "").replace(/^\/+|\/+$/g, "");
      if (s) toolSlugs.add(s);
    }
  } catch {}

  try {
    const csData = JSON.parse(
      fs.readFileSync(path.join(ENDPOINTS_DIR, toCacheFileName("case-study/")), "utf8")
    );
    const list = Array.isArray(csData?.case_study) ? csData.case_study : Array.isArray(csData) ? csData : [];
    for (const c of list) {
      const s = (c?.slug || c?.slug_url || "").replace(/^\/+|\/+$/g, "");
      if (s) caseStudySlugs.add(s);
    }
  } catch {}

  try {
    const indData = JSON.parse(
      fs.readFileSync(path.join(ENDPOINTS_DIR, toCacheFileName("seo-industry/")), "utf8")
    );
    const cards = indData?.card || indData?.industries || [];
    for (const c of cards) {
      const s = (c?.slug || "").replace(/^\/+|\/+$/g, "");
      if (s) industryIds.add(s);
    }
  } catch {}

  // Build dynamic endpoint list
  const dynamicEndpoints = new Set();

  for (const s of serviceSlugs) {
    dynamicEndpoints.add(`service-package/${s}/`);
    dynamicEndpoints.add(`quick-link/slug/?slug=${s}/`);
    if (s.includes("seo/company") || s.includes("seo/services")) {
      const locPart = s.split("/").pop();
      const isCompany = s.includes("seo/company");
      dynamicEndpoints.add(`location/seo-${isCompany ? "company" : "services"}-${locPart}`);
    }
  }

  for (const [fullPath, parts] of blogParamsMap.entries()) {
    metaSlugSet.add(fullPath);
    if (parts.length === 1) {
      dynamicEndpoints.add(`blogs/?category=${parts[0]}&page=1`);
    } else {
      dynamicEndpoints.add(`blog-details/${parts[0]}/${parts[1]}/`);
    }
  }

  // Blog pagination pages (check total count from blogs/?page=1)
  let totalBlogs = 0;
  try {
    const b1 = JSON.parse(
      fs.readFileSync(path.join(ENDPOINTS_DIR, toCacheFileName("blogs/?page=1")), "utf8")
    );
    totalBlogs = b1?.count || 0;
  } catch {}
  const blogTotalPages = Math.max(1, Math.min(40, Math.ceil(totalBlogs / 12) || 1));
  const blogPageNumbers = Array.from({ length: blogTotalPages }, (_, i) => String(i + 1));
  for (const pNum of blogPageNumbers) {
    dynamicEndpoints.add(`blogs/?page=${pNum}`);
  }

  for (const a of authorSlugs) {
    metaSlugSet.add(`authors/${a}`);
    dynamicEndpoints.add(`author/${a}/`);
  }

  for (const [fullPath, parts] of newsParamsMap.entries()) {
    metaSlugSet.add(fullPath);
    if (parts.length === 1) {
      dynamicEndpoints.add(`news/?category=${parts[0]}&page=1`);
    } else {
      dynamicEndpoints.add(`news-details/${parts[0]}/${parts[1]}/`);
    }
  }

  for (const cs of caseStudySlugs) {
    metaSlugSet.add(`case-studies/${cs}`);
    metaSlugSet.add(`/case-studies/${cs}`);
    dynamicEndpoints.add(`case-study/${cs}/`);
  }

  for (const t of toolSlugs) {
    metaSlugSet.add(`seo-tools/${t}`);
    dynamicEndpoints.add(`tools/${t}/`);
  }

  for (const ind of industryIds) {
    metaSlugSet.add(`seo-by-industry/${ind}`);
    dynamicEndpoints.add(`seo-industry/${ind}/`);
  }

  for (const [fullPath, obj] of industryNonIdsMap.entries()) {
    metaSlugSet.add(fullPath);
    dynamicEndpoints.add(`seo-industry/${obj.id}/${obj.nonId}/`);
  }

  for (const pid of portfolioIds) {
    metaSlugSet.add(`portfolio/${pid}`);
  }

  for (const [fullPath, parts] of mentionParamsMap.entries()) {
    metaSlugSet.add(fullPath);
    const target = parts.length === 1 ? parts[0] : parts[1];
    dynamicEndpoints.add(`mention-data/${target}/`);
  }

  console.log(`Fetching ${dynamicEndpoints.size} dynamic endpoints...`);
  await runPool([...dynamicEndpoints], fetchAndSaveEndpoint);

  // Filter serviceSlugs to only those that actually returned valid service-package data (has data)
  const validServiceSlugs = [];
  for (const s of serviceSlugs) {
    const file = path.join(ENDPOINTS_DIR, toCacheFileName(`service-package/${s}/`));
    if (fs.existsSync(file)) {
      try {
        const json = JSON.parse(fs.readFileSync(file, "utf8"));
        if (json && json.data) {
          validServiceSlugs.push(s);
        }
      } catch {}
    }
  }

  const validBlogParams = [];
  for (const [fullPath, parts] of blogParamsMap.entries()) {
    const ep =
      parts.length === 1
        ? `blogs/?category=${parts[0]}&page=1`
        : `blog-details/${parts[0]}/${parts[1]}/`;
    if (fs.existsSync(path.join(ENDPOINTS_DIR, toCacheFileName(ep)))) {
      validBlogParams.push(parts);
    }
  }

  const validNewsParams = [];
  for (const [, parts] of newsParamsMap.entries()) {
    const ep =
      parts.length === 1
        ? `news/?category=${parts[0]}&page=1`
        : `news-details/${parts[0]}/${parts[1]}/`;
    if (fs.existsSync(path.join(ENDPOINTS_DIR, toCacheFileName(ep)))) {
      validNewsParams.push(parts);
    }
  }

  const validCaseStudySlugs = [...caseStudySlugs].filter((cs) =>
    fs.existsSync(path.join(ENDPOINTS_DIR, toCacheFileName(`case-study/${cs}/`)))
  );

  const validToolSlugs = [...toolSlugs].filter((t) =>
    fs.existsSync(path.join(ENDPOINTS_DIR, toCacheFileName(`tools/${t}/`)))
  );

  const validIndustryIds = [...industryIds].filter((ind) =>
    fs.existsSync(path.join(ENDPOINTS_DIR, toCacheFileName(`seo-industry/${ind}/`)))
  );

  const validMentionParams = [];
  for (const [, parts] of mentionParamsMap.entries()) {
    const target = parts.length === 1 ? parts[0] : parts[1];
    if (fs.existsSync(path.join(ENDPOINTS_DIR, toCacheFileName(`mention-data/${target}/`)))) {
      validMentionParams.push(parts);
    }
  }

  // Fetch meta-data/ for all valid slugs
  console.log(`Fetching metadata for ${metaSlugSet.size} slugs...`);
  let metaSuccessCount = 0;
  await runPool([...metaSlugSet], async (slug) => {
    const normalized = slug === "/" ? "/" : slug.replace(/^\/+|\/+$/g, "") || "/";
    const res = await fetchJsonWithRetry(`${BASE_URL}meta-data/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ slug: normalized }),
    });
    if (res.ok && res.data?.data) {
      fs.writeFileSync(
        path.join(META_DIR, toCacheFileName(normalized)),
        JSON.stringify(res.data.data)
      );
      metaSuccessCount++;
    }
  });

  const allRoutes = [
    ...Array.from(DEDICATED_ROUTES).map((r) => (r === "" ? "/" : `/${r}/`)),
    ...validServiceSlugs.map((s) => `/${s}/`),
    ...validBlogParams.map((parts) => `/blog/${parts.join("/")}/`),
    ...blogPageNumbers.map((n) => `/blog/page/${n}/`),
    ...[...authorSlugs].map((a) => `/authors/${a}/`),
    ...validNewsParams.map((parts) => `/news/${parts.join("/")}/`),
    ...validCaseStudySlugs.map((cs) => `/case-studies/${cs}/`),
    ...validToolSlugs.map((t) => `/seo-tools/${t}/`),
    ...validIndustryIds.map((ind) => `/seo-by-industry/${ind}/`),
    ...[...portfolioIds].map((pid) => `/portfolio/${pid}/`),
    ...validMentionParams.map((parts) => `/mentions/${parts.join("/")}/`),
  ];

  const routesManifest = {
    generatedAt: new Date().toISOString(),
    totalUrls: allRoutes.length,
    serviceSlugs: validServiceSlugs,
    blogParams: validBlogParams,
    blogPageNumbers,
    authorSlugs: [...authorSlugs],
    newsParams: validNewsParams,
    caseStudySlugs: validCaseStudySlugs,
    toolSlugs: validToolSlugs,
    industryIds: validIndustryIds,
    industryNonIds: [],
    portfolioIds: [...portfolioIds],
    mentionParams: validMentionParams,
    allRoutes: [...new Set(allRoutes)],
  };

  fs.writeFileSync(path.join(CACHE_ROOT, "routes.json"), JSON.stringify(routesManifest, null, 2));
  fs.writeFileSync(
    path.join(CACHE_ROOT, "manifest.json"),
    JSON.stringify(
      {
        generatedAt: routesManifest.generatedAt,
        endpointSuccessCount,
        metaSuccessCount,
        totalRoutes: routesManifest.allRoutes.length,
        failuresCount: failures.length,
        failures: failures.slice(0, 50),
      },
      null,
      2
    )
  );

  console.log("Static data generation complete!");
  console.log(`- Endpoints cached: ${endpointSuccessCount}`);
  console.log(`- Meta entries cached: ${metaSuccessCount}`);
  console.log(`- Total static routes: ${routesManifest.allRoutes.length}`);
  console.log(`- Failed/404 optional endpoints: ${failures.length}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
