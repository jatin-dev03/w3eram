import { sanitizeInternalHttpUrls } from "@/util/api-data";
import { getStaticEndpoint } from "@/lib/static-data";
import { notFound } from "next/navigation";

type FetchDataOptions = {
  optional?: boolean;
};

export default async function fetchData(
  slug: string,
  { optional = false }: FetchDataOptions = {},
) {
  if (!slug || slug.split("/").some((part) => !part || part === "undefined")) {
    return notFound();
  }

  const normalized = slug.replace(/^\/+|\/+$/g, "");
  const data = await getStaticEndpoint(`${normalized}/`);

  if (!data) {
    if (optional) {
      return null;
    }
    return notFound();
  }

  return sanitizeInternalHttpUrls(data);
}
