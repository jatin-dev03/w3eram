import { BASE_URL } from "@/util/api";
import { cache } from "react";
import { readStaticMeta } from "@/lib/static-data";

function sanitizeMetaUrls<T>(data: T): T {
  if (!data) return data;
  if (typeof data === "string") {
    return data.replace(/http:\/\/(www\.)?w3era\.com/gi, "https://www.w3era.com") as unknown as T;
  }
  if (Array.isArray(data)) {
    return data.map(sanitizeMetaUrls) as unknown as T;
  }
  if (typeof data === "object") {
    const sanitized: Record<string, any> = {};
    for (const [key, value] of Object.entries(data as Record<string, any>)) {
      sanitized[key] = sanitizeMetaUrls(value);
    }
    return sanitized as unknown as T;
  }
  return data;
}

function normalizeSlug(slug: string): string {
  if (!slug) return '/';
  return slug.replace(/^\/+|\/+$/g, '') || '/';
}

const fetchMetaCached = cache(
  async (normalizedSlug: string) => {
    const cachedMeta = readStaticMeta(normalizedSlug);
    if (cachedMeta) {
      return sanitizeMetaUrls(cachedMeta);
    }

    if (process.env.ALLOW_LIVE_BUILD_FETCH === "true") {
      try {
        const res = await fetch(`${BASE_URL}meta-data/`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ slug: normalizedSlug }),
          cache: 'force-cache',
        });

        const contentType = res.headers.get("content-type");
        if (contentType && contentType.includes("application/json")) {
          const data = await res.json();
          return sanitizeMetaUrls(data.data);
        }
      } catch (error) {
        console.error("Error fetching meta data:", error);
      }
    }
    return null;
  }
);

export async function fetchMeta(slug: string) {
  return fetchMetaCached(normalizeSlug(slug));
}
