export function sanitizeInternalHttpUrls<T>(data: T): T {
  if (!data) return data;
  if (typeof data === "string") {
    return data.replace(/http:\/\/(www\.)?w3era\.com/gi, "https://www.w3era.com") as unknown as T;
  }
  if (Array.isArray(data)) {
    return data.map(sanitizeInternalHttpUrls) as unknown as T;
  }
  if (typeof data === "object") {
    const sanitized: Record<string, any> = {};
    for (const [key, value] of Object.entries(data as Record<string, any>)) {
      sanitized[key] = sanitizeInternalHttpUrls(value);
    }
    return sanitized as unknown as T;
  }
  return data;
}

