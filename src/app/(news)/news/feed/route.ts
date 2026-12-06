import { BASE_URL } from "@/util/api";
import RSS from "rss";

export const dynamic = "force-static";

export async function GET() {
  // Fetch data from the API
  const apiResponse = await fetch(`${BASE_URL}news-data/`);
  const apiData = await apiResponse.json();
  
  
  const res: any = await fetch(`${BASE_URL}meta-data/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ slug: "news", }),
    next: { revalidate: 300 },
  });
  const metaData = await res.json();

  const final_url = `news`;

  const feed = new RSS({
    title: metaData?.data?.title,
    description: metaData?.data?.description,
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
  apiData?.recent_news.forEach((blog: any) => {
    const htmlDescription = `
    <div>
        <img src="${blog.image || apiData?.image}" style='width: 100%;'>
        <div>${blog.meta_description || apiData?.meta_description}</div>
    </div>
    `;
    // Add the item to the feed
    feed.item({
      title: blog.meta_title,
      description: htmlDescription, // Use the constructed htmlDescription for each blog
      url: `https://www.w3era.com/news/${blog.category}/${blog.slug_link}`,
      guid: `https://www.w3era.com/news/${blog.category}/${blog.slug_link}/`,
      date: blog.blog_date,
      author: blog.author.name,
      // custom_elements: [{ guid: { _attr: { isPermaLink: "false" }, _cdata: `https://www.w3era.com/${blog.final_url}/` } }],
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
