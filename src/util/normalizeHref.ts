export const normalizeHref = (href?: string | null) => {
  let value = String(href ?? "").trim();

  if (!value || value === "null" || value === "undefined") return "#";

  value = value.replace(/^(https?:)\/(?!\/)/i, "$1//");
  value = value.replace(/^https?:\/\/(www\.)?w3era\.com/i, "");

  if (/^https?:\/\/\/?[^./?#]+\/?$/i.test(value)) {
    value = value.replace(/^https?:\/\/\/?/i, "/");
  }

  if (/^tel[\s.:/-]+/i.test(value)) {
    const phoneNumber = value.replace(/^tel[\s.:/-]+/i, "").replace(/[^\d+]/g, "");
    return phoneNumber ? `tel:${phoneNumber}` : "#";
  }

  if (
    value.startsWith("/") ||
    value.startsWith("#") ||
    value.startsWith("http://") ||
    value.startsWith("https://") ||
    value.startsWith("tel:") ||
    value.startsWith("mailto:")
  ) {
    return value;
  }

  return `/${value}`;
};