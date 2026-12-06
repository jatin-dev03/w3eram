import RSS from "rss";
import { BASE_URL } from "@/util/api";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return [{ serviceId: "seo" }];
}

export async function GET() {
  // Fetch data from the API
  const apiResponse = await fetch(`${BASE_URL}service-data/`);
  const apiData = await apiResponse.json();

//   const final_url = `blog/${slug}`;
const final_url = `service`;
  // Create the RSS feed with proper configuration
const feed = new RSS({
    title: apiData?.blog_meta_title,
    description: apiData?.blog_meta_description,
    site_url: `https://www.w3era.com/${final_url}`,
    feed_url: `https://www.w3era.com/${final_url}/feed`,
    language: "en",
    generator: "RSS for Node",
    custom_elements: [
    {
        "atom:link": {
        _attr: {
            href: `https://www.w3era.com/${final_url}/feed`,
          },
        },
      },
    ],
  });

  // Create HTML description with image
  (apiData?.services || []).forEach((service:any) => {
    const htmlDescription = `
    <div>
        <img src="${service.image || apiData?.image}" style='width: 100%;'>
        <div>${service.meta_description || apiData?.meta_description}</div>
    </div>
    `;
    // Add the item to the feed
    feed.item({
        title: service.meta_title,
        description: htmlDescription, // Use the constructed htmlDescription for each service
        url: `https://www.w3era.com/${service.slug_link}/`,
        guid: `https://www.w3era.com/${service.slug_link}/`,
        date: service.updated_at || service.created_at || new Date(),
    });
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
