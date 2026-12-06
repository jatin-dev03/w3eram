/**
 * URL normalization utility for W3era frontend.
 * Handles protocol cleaning, relative path resolution, phone numbers,
 * mailto, and null/undefined values safely.
 */

export function normalizeUrl(
  rawUrl: unknown,
  fallback?: string
): string | null {
  if (rawUrl === null || rawUrl === undefined) {
    return fallback ? normalizeUrl(fallback) : null;
  }

  let url = String(rawUrl).trim();

  // Handle common null-like string values
  if (
    !url ||
    url === "null" ||
    url === "undefined" ||
    url === "None" ||
    url === "#"
  ) {
    return fallback ? normalizeUrl(fallback) : null;
  }

  // Handle accidental backslashes (e.g. Windows paths, escaped slashes like /\ or \/ )
  url = url.replace(/\\+/g, "");

  // Handle phone numbers
  // Matches "tel:", "tel.", "tel ", or raw numbers intended as tel links
  const telMatch = url.match(/^tel[\s.:]+(.*)$/i);
  if (telMatch) {
    const phone = telMatch[1].trim();
    // Keep numbers and valid phone symbols (+, -, space, parens)
    const cleaned = phone.replace(/[^\d+]/g, "");
    return `tel:${cleaned || phone}`;
  }

  // Handle mailto links
  if (/^mailto:/i.test(url)) {
    return url;
  }

  // Handle anchor / hash links
  if (url.startsWith("#")) {
    return url;
  }

  // Handle corrupted absolute URLs like "/https:/...", "/https://...", "https://www.w3era.com/https:/..."
  const corruptedMatch = url.match(/(?:https?:\/\/[^\/]+)?\/(https?:\/.*)/i);
  if (corruptedMatch) {
    // Reconstruct proper protocol
    const recovered = corruptedMatch[1].replace(/^(https?):\/+/, "$1://");
    return normalizeUrl(recovered);
  }

  // Repair single-slash protocol typo at start of string (e.g. "https:/w3era.com" -> "https://w3era.com")
  if (/^https?:\/(?!\/)/i.test(url)) {
    url = url.replace(/^(https?):\/+/i, "$1://");
  }

  // Handle absolute URLs (http:// or https://)
  if (/^https?:\/\//i.test(url)) {
    try {
      // Upgrade internal w3era HTTP URLs to HTTPS
      url = url.replace(/^http:\/\/(www\.)?w3era\.com/i, "https://www.w3era.com");
      const parsed = new URL(url);
      // If the URL points to our own domain www.w3era.com, convert to root-relative path
      if (parsed.hostname === "www.w3era.com" || parsed.hostname === "w3era.com") {
        const fullPath = parsed.pathname + parsed.search + parsed.hash;
        return fullPath.startsWith("/") ? fullPath : `/${fullPath}`;
      }
      return parsed.toString();
    } catch {
      return url;
    }
  }

  // Handle protocol-relative URLs (starts with //)
  if (url.startsWith("//")) {
    url = url.replace(/^\/+/, "/");
  }

  // Ensure internal relative paths start with a leading slash
  if (!url.startsWith("/")) {
    url = `/${url}`;
  }

  // Collapse multiple consecutive forward slashes in path
  url = url.replace(/\/+/g, "/");

  return url;
}

/**
 * Returns true if the URL points to an external destination (different domain or protocol).
 * Internal W3era URLs (both relative and absolute) return false.
 */
export function isExternalUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  // If it's an internal W3era URL (http:// or https://), it is NOT external!
  if (/^https?:\/\/(www\.)?w3era\.com(\/|$)/i.test(url)) {
    return false;
  }
  return (
    url.startsWith("http://") ||
    url.startsWith("https://") ||
    url.startsWith("tel:") ||
    url.startsWith("mailto:")
  );
}

/**
 * Ensures an internal W3era URL is fully qualified with HTTPS canonical hostname.
 */
export function toCanonicalUrl(rawUrl: unknown): string {
  const normalized = normalizeUrl(rawUrl);
  if (!normalized) return "https://www.w3era.com/";
  if (normalized.startsWith("https://www.w3era.com/")) return normalized;
  if (normalized.startsWith("/")) {
    const cleanPath = normalized.replace(/^\/?(?:https?:\/+(?:www\.)?w3era\.com)?/i, "/").replace(/^\/+/, "/");
    return `https://www.w3era.com${cleanPath}`;
  }
  return normalized;
}
