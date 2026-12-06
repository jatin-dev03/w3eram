/**
 * Shared in-memory and session-storage cache for Blog & News sidebar data.
 * Eliminates redundant 1.17 MB (blog) and 306 KB (news) network requests
 * across component lifecycles, accordions, and SPA navigations.
 */

import axios from 'axios';
import { BASE_URL } from '@/util/api';

export interface BlogSidebarData {
  recent_blogs: any[];
  category: any[];
}

const BLOG_SIDEBAR_KEY = 'w3era_blog_sidebar_cache';
const NEWS_CATEGORIES_KEY = 'w3era_news_cat_cache';
const TTL_MS = 60 * 60 * 1000; // 1 hour TTL

// Module-level in-memory cache
let memBlogSidebar: BlogSidebarData | null = null;
let memNewsCategories: any[] | null = null;

// In-flight request deduplication promises
let blogSidebarPromise: Promise<BlogSidebarData | null> | null = null;
let newsCategoriesPromise: Promise<any[] | null> | null = null;

function readStorage<T>(key: string): T | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const item = JSON.parse(raw);
    if (Date.now() - item.ts < TTL_MS) {
      return item.data as T;
    }
    sessionStorage.removeItem(key);
  } catch {
    // sessionStorage disabled or unavailable
  }
  return null;
}

function writeStorage(key: string, data: any) {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {
    // Ignore storage quota errors
  }
}

export function getCachedBlogSidebar(): BlogSidebarData | null {
  if (memBlogSidebar) return memBlogSidebar;
  const stored = readStorage<BlogSidebarData>(BLOG_SIDEBAR_KEY);
  if (stored) {
    memBlogSidebar = stored;
    return stored;
  }
  return null;
}

export function setCachedBlogSidebar(data: BlogSidebarData) {
  if (!data?.recent_blogs || !data?.category) return;
  memBlogSidebar = data;
  writeStorage(BLOG_SIDEBAR_KEY, data);
}

export async function fetchBlogSidebarData(): Promise<BlogSidebarData | null> {
  const cached = getCachedBlogSidebar();
  if (cached) return cached;

  if (blogSidebarPromise) {
    return blogSidebarPromise;
  }

  blogSidebarPromise = (async () => {
    try {
      const res = await axios.get(`${BASE_URL}blogs/?page=1`);
      const data: BlogSidebarData = {
        recent_blogs: res?.data?.results?.recent_blogs || [],
        category: res?.data?.results?.category || [],
      };
      setCachedBlogSidebar(data);
      return data;
    } catch (err) {
      console.error('Error fetching blog sidebar data:', err);
      return null;
    } finally {
      blogSidebarPromise = null;
    }
  })();

  return blogSidebarPromise;
}

export function getCachedNewsCategories(): any[] | null {
  if (memNewsCategories) return memNewsCategories;
  const stored = readStorage<any[]>(NEWS_CATEGORIES_KEY);
  if (stored) {
    memNewsCategories = stored;
    return stored;
  }
  return null;
}

export function setCachedNewsCategories(categories: any[]) {
  if (!categories || !Array.isArray(categories)) return;
  memNewsCategories = categories;
  writeStorage(NEWS_CATEGORIES_KEY, categories);
}

export async function fetchNewsCategories(): Promise<any[] | null> {
  const cached = getCachedNewsCategories();
  if (cached) return cached;

  if (newsCategoriesPromise) {
    return newsCategoriesPromise;
  }

  newsCategoriesPromise = (async () => {
    try {
      const res = await axios.get(`${BASE_URL}news/?page=1`);
      const cats = res?.data?.results?.category || [];
      setCachedNewsCategories(cats);
      return cats;
    } catch (err) {
      console.error('Error fetching news categories:', err);
      return null;
    } finally {
      newsCategoriesPromise = null;
    }
  })();

  return newsCategoriesPromise;
}
