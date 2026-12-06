import type { CSSProperties } from "react";

import { BASE_URL } from "@/util/api";

export type BlogHeadingTag = "H2" | "H3";

export type BlogHeading = {
  id: string;
  text: string;
  tag: BlogHeadingTag;
};

type BlogListingResults = {
  blogs: any[];
  categories: any[];
  category: any[];
  category_details: any;
  favourite_blogs: any[];
  recent_blogs: any[];
  recent_news: any[];
  youtube_video: any[];
  [key: string]: any;
};

export type BlogListingData = {
  count: number;
  results: BlogListingResults;
  [key: string]: any;
};

const EMPTY_RESULTS: BlogListingResults = {
  blogs: [],
  categories: [],
  category: [],
  category_details: null,
  favourite_blogs: [],
  recent_blogs: [],
  recent_news: [],
  youtube_video: [],
};

export const EMPTY_BLOG_LISTING: BlogListingData = {
  count: 0,
  results: EMPTY_RESULTS,
};

const BLOG_BANNER_IMAGES = [
  "/blog/blog-inner-bg1.webp",
  "/blog/blog-inner-bg2.webp",
  "/blog/blog-inner-bg3.webp",
  "/blog/blog-inner-bg4.webp",
  "/blog/blog-inner-bg5.webp",
] as const;

import { getStaticEndpoint } from "@/lib/static-data";

export async function fetchBlogListing(page = 1): Promise<BlogListingData> {
  try {
    const data = await getStaticEndpoint<Partial<BlogListingData>>(`blogs/?page=${page}`);
    if (!data) {
      return EMPTY_BLOG_LISTING;
    }

    return {
      ...EMPTY_BLOG_LISTING,
      ...data,
      results: {
        ...EMPTY_RESULTS,
        ...data.results,
      },
    };
  } catch (error) {
    console.error("Error fetching blog listing", error);
    return EMPTY_BLOG_LISTING;
  }
}

export function projectBlogListingForClient(
  data: BlogListingData
): BlogListingData {
  if (!data?.results) return data;

  return {
    ...data,
    results: {
      ...data.results,
      categories: Array.isArray(data.results.categories)
        ? data.results.categories.map((category) => ({
            ...category,
            blogs: Array.isArray(category.blogs)
              ? category.blogs.slice(0, 4)
              : [],
          }))
        : [],
      youtube_video: data.results.youtube_video || [],
    },
  };
}

export function transformBlogBodyHtml(body: string | null | undefined): {
  html: string;
  headings: BlogHeading[];
} {
  if (!body) {
    return {
      html: "",
      headings: [],
    };
  }

  const headings: BlogHeading[] = [];
  const slugCounts = new Map<string, number>();

  const html = body.replace(/<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi, (match, level, rawAttributes, innerHtml) => {
    const text = extractHeadingText(innerHtml);

    if (!text) {
      return match;
    }

    const existingIdMatch = rawAttributes.match(/\sid=(['"])(.*?)\1/i);
    const baseId = slugifyHeading(existingIdMatch?.[2] || text);
    const finalId = getUniqueSlug(baseId || "section", slugCounts);
    const tag = `H${level}` as BlogHeadingTag;

    headings.push({
      id: finalId,
      text,
      tag,
    });

    return `<h${level}${upsertAttribute(rawAttributes, "id", finalId)}>${innerHtml}</h${level}>`;
  });

  return {
    html,
    headings,
  };
}

export function getBlogBannerStyle(seed: string | null | undefined): CSSProperties {
  const image = BLOG_BANNER_IMAGES[getHash(seed || "") % BLOG_BANNER_IMAGES.length];

  return {
    backgroundImage: `url(${image})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  };
}

function extractHeadingText(value: string): string {
  return decodeHtmlEntities(value.replace(/<[^>]+>/g, " "))
    .replace(/\s+/g, " ")
    .trim();
}

function slugifyHeading(value: string): string {
  return decodeHtmlEntities(value)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function getUniqueSlug(baseSlug: string, slugCounts: Map<string, number>): string {
  const count = slugCounts.get(baseSlug) ?? 0;
  slugCounts.set(baseSlug, count + 1);

  return count === 0 ? baseSlug : `${baseSlug}-${count + 1}`;
}

function upsertAttribute(attributes: string, attributeName: string, attributeValue: string): string {
  const escapedValue = escapeHtmlAttribute(attributeValue);
  const attributePattern = new RegExp(`(\\s${attributeName}=)(['"])(.*?)\\2`, "i");

  if (attributePattern.test(attributes)) {
    return attributes.replace(attributePattern, `$1"${escapedValue}"`);
  }

  return `${attributes} ${attributeName}="${escapedValue}"`;
}

function escapeHtmlAttribute(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

function decodeHtmlEntities(value: string): string {
  const namedEntities: Record<string, string> = {
    amp: "&",
    apos: "'",
    gt: ">",
    hellip: "...",
    ldquo: '"',
    lsquo: "'",
    mdash: "-",
    nbsp: " ",
    ndash: "-",
    quot: '"',
    rdquo: '"',
    rsquo: "'",
    lt: "<",
  };

  return value.replace(/&(#x?[0-9a-f]+|\w+);/gi, (entity, reference) => {
    if (reference.startsWith("#x") || reference.startsWith("#X")) {
      return String.fromCodePoint(Number.parseInt(reference.slice(2), 16));
    }

    if (reference.startsWith("#")) {
      return String.fromCodePoint(Number.parseInt(reference.slice(1), 10));
    }

    return namedEntities[reference.toLowerCase()] ?? entity;
  });
}

function getHash(value: string): number {
  let hash = 0;

  for (let index = 0; index < value.length; index += 1) {
    hash = (hash * 31 + value.charCodeAt(index)) >>> 0;
  }

  return hash;
}
