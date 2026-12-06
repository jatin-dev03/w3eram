import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { BASE_URL } from "@/util/api";

const CACHE_ROOT = path.join(process.cwd(), "src", "data", "static-cache");
const ENDPOINTS_DIR = path.join(CACHE_ROOT, "endpoints");
const META_DIR = path.join(CACHE_ROOT, "meta");
const ROUTES_FILE = path.join(CACHE_ROOT, "routes.json");

export interface StaticRoutesManifest {
  generatedAt: string;
  totalUrls: number;
  serviceSlugs: string[];
  blogParams: string[][];
  blogPageNumbers: string[];
  authorSlugs: string[];
  newsParams: string[][];
  caseStudySlugs: string[];
  toolSlugs: string[];
  industryIds: string[];
  industryNonIds: { id: string; nonId: string }[];
  portfolioIds: string[];
  mentionParams: string[][];
  allRoutes: string[];
}

export function normalizeEndpoint(endpoint: string): string {
  return endpoint.replace(/^\/+/, "").trim();
}

export function normalizeMetaSlug(slug: string): string {
  if (!slug) return "/";
  return slug.replace(/^\/+|\/+$/g, "") || "/";
}

export function toCacheFileName(key: string): string {
  const hash = crypto.createHash("sha1").update(key).digest("hex").slice(0, 16);
  const safe = key
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 48);
  return `${safe || "root"}__${hash}.json`;
}

export function readStaticEndpoint<T = any>(endpoint: string): T | null {
  const normalized = normalizeEndpoint(endpoint);
  const candidates = [
    normalized,
    normalized.endsWith("/") ? normalized.slice(0, -1) : `${normalized}/`,
  ];

  for (const candidate of candidates) {
    const filePath = path.join(ENDPOINTS_DIR, toCacheFileName(candidate));
    if (fs.existsSync(filePath)) {
      try {
        return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function readStaticMeta(slug: string): any | null {
  const normalized = normalizeMetaSlug(slug);
  const filePath = path.join(META_DIR, toCacheFileName(normalized));
  if (fs.existsSync(filePath)) {
    try {
      return JSON.parse(fs.readFileSync(filePath, "utf8"));
    } catch {
      return null;
    }
  }
  return null;
}

export function readStaticRoutes(): StaticRoutesManifest {
  if (!fs.existsSync(ROUTES_FILE)) {
    return {
      generatedAt: "",
      totalUrls: 0,
      serviceSlugs: [],
      blogParams: [],
      blogPageNumbers: ["1"],
      authorSlugs: [],
      newsParams: [],
      caseStudySlugs: [],
      toolSlugs: [],
      industryIds: [],
      industryNonIds: [],
      portfolioIds: [],
      mentionParams: [],
      allRoutes: ["/"],
    };
  }
  return JSON.parse(fs.readFileSync(ROUTES_FILE, "utf8")) as StaticRoutesManifest;
}

export async function getStaticEndpoint<T = any>(endpoint: string): Promise<T | null> {
  const cached = readStaticEndpoint<T>(endpoint);
  if (cached !== null) {
    return cached;
  }

  if (process.env.ALLOW_LIVE_BUILD_FETCH === "true") {
    try {
      const normalized = normalizeEndpoint(endpoint);
      const url = normalized.startsWith("http") ? normalized : `${BASE_URL}${normalized}`;
      const res = await fetch(url, { cache: "force-cache" });
      if (res.ok) {
        return (await res.json()) as T;
      }
    } catch {
      return null;
    }
  }

  return null;
}
