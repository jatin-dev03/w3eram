import { BASE_URL } from "@/util/api";
import { readStaticRoutes } from "@/lib/static-data";
import RSS from "rss";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return readStaticRoutes()
    .blogParams.filter((p) => p.length === 2)
    .slice(0, 20)
    .map(([next, slug]) => ({ next, slug }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ next: string; slug: string }> }
) {
  const { next, slug: postSlug } = await context.params;
  const slug = `${next}/${postSlug}`;
  // Fetch data from the API
  const apiResponse = await fetch(`${BASE_URL}blog-data/${slug}/`);
  const apiData = await apiResponse.json();
  const final_url = `blog/${slug}`;
  // Create the RSS feed with proper configuration
  const feed = new RSS({
    title: apiData?.blog_meta_title,
    description: apiData?.blog_meta_description,
    site_url: `https://www.w3era.com/${final_url}`,
    feed_url: `https://www.w3era.com/${final_url}/feed`,
    language: "en",
    pubDate: apiData.blog_date,
    generator: "RSS for Node",
    // custom_namespaces: {
    //   atom: "http://www.w3.org/2005/Atom",
    //   dc: "http://purl.org/dc/elements/1.1/",
    //   content: "http://purl.org/rss/1.0/modules/content/",
    // },
    custom_elements: [
      {
        "atom:link": {
          _attr: {
            href: `https://www.w3era.com/${final_url}/feed`,
            // rel: "self",
            // type: "application/rss+xml",
          },
        },
      },
    ],
  });
  // Create HTML description with image
  const htmlDescription = `
  <div>
    <img src="${apiData?.image}" style='width: 100%;'>
    <div>${apiData?.meta_description}</div>
  </div>
`;
  // Add the item to the feed
  feed.item({
    title: apiData.meta_title,
    description: htmlDescription,
    url: `https://www.w3era.com/${final_url}/`,
    guid: `https://www.w3era.com/${final_url}/`,
    date: apiData.blog_date,
    author: apiData.author,
    // custom_elements: [{ guid: { _attr: { isPermaLink: "false" }, _cdata: `https://www.w3era.com/${final_url}/` } }],
  });

  // Generate the XML feed
  const rssFeed = feed.xml({ indent: true });

  // Remove the XML declaration from the beginning of the RSS feed
  const cleanedRssFeed = rssFeed.replace(/^<\?xml version="1\.0" encoding="UTF-8"\?>\s*/, '');

  // Return the feed with proper content type
  return new Response(cleanedRssFeed, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
