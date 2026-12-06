type HtmlLike = unknown;

const cleanHtmlHrefs = (html: string): string => {
  if (!html) return "";
  // Upgrade all internal W3era HTTP URLs (both www and non-www) to HTTPS
  let sanitized = html.replace(/http:\/\/(www\.)?w3era\.com/gi, "https://www.w3era.com");

  sanitized = sanitized.replace(/href=(["'])(.*?)\1/g, (match, quote, href) => {
    let cleaned = href.trim();
    // Fix trailing backslash typos in CMS hrefs (e.g. href=".../\" or href="...\/")
    if (cleaned.includes("\\")) {
      cleaned = cleaned.replace(/[\\/]*\\[\\/]*$/, "/").replace(/\\+/g, "");
    }
    // Fix corrupted double protocol in CMS HTML hrefs (e.g. https://www.w3era.com/https:/...)
    const corruptedMatch = cleaned.match(/(?:https?:\/\/[^\/]+)?\/(https?:\/.*)/i);
    if (corruptedMatch) {
      cleaned = corruptedMatch[1].replace(/^(https?):\/+/, "$1://");
    }
    // Fix single-slash protocol typos (e.g. https:/www.w3era.com/...)
    if (/^https?:\/(?!\/)/i.test(cleaned)) {
      cleaned = cleaned.replace(/^(https?):\/+/i, "$1://");
    }
    // Ensure internal W3era URLs in href are HTTPS
    cleaned = cleaned.replace(/^http:\/\/(www\.)?w3era\.com/i, "https://www.w3era.com");
    return `href=${quote}${cleaned}${quote}`;
  });

  // Ensure navigation links in HTML descriptions open in a new tab
  sanitized = sanitized.replace(/<a\b([^>]*)>/gi, (match, attrs) => {
    const hrefMatch = attrs.match(/href=(["'])(.*?)\1/i);
    if (!hrefMatch) return match;
    const href = hrefMatch[2].trim();
    if (!href || href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:")) {
      return match;
    }

    let updatedAttrs = attrs;
    if (/target=(["'])(.*?)\1/i.test(updatedAttrs)) {
      updatedAttrs = updatedAttrs.replace(/target=(["'])(.*?)\1/i, 'target="_blank"');
    } else {
      updatedAttrs += ' target="_blank"';
    }

    if (/rel=(["'])(.*?)\1/i.test(updatedAttrs)) {
      updatedAttrs = updatedAttrs.replace(/rel=(["'])(.*?)\1/i, 'rel="noopener noreferrer"');
    } else {
      updatedAttrs += ' rel="noopener noreferrer"';
    }

    return `<a${updatedAttrs}>`;
  });
  return sanitized;
};

const toHtmlString = (value: HtmlLike): string => {
  if (typeof value === "string") return cleanHtmlHrefs(value);
  if (typeof value === "number") return String(value);

  if (value && typeof value === "object" && "__html" in value) {
    const htmlValue = (value as { __html?: unknown }).__html;
    return typeof htmlValue === "string" ? cleanHtmlHrefs(htmlValue) : "";
  }

  return "";
};

export const htmlContent = (value: HtmlLike) => ({
  __html: toHtmlString(value),
});

export { toHtmlString };
