import RSS from "rss";
import { BASE_URL } from "@/util/api";
import { readStaticRoutes, getStaticEndpoint, readStaticMeta } from "@/lib/static-data";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return readStaticRoutes()
    .newsParams.filter((p) => p.length === 2)
    .slice(0, 20)
    .map(([next, slug]) => ({ next, slug }));
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ next: string; slug: string }> }
) {
  const { next, slug } = await context.params;
  

  const apiData = await getStaticEndpoint(`news-details/${next}/${slug}/`).catch(() => null);
  const metaData = { data: readStaticMeta(`news/${next}/${slug}`) };

  const final_url = `news/${next}/${slug}`;

  const feed = new RSS({
    title: metaData?.data?.title || `${slug} Feed`,
    description: metaData?.data?.description || `RSS feed for ${slug}`,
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

  // Feed population
  apiData?.results?.recent_news?.forEach((blog: any) => {
    const htmlDescription = `
      <div>
        <img src="${blog.image || apiData?.image}" style='width: 100%;'>
        <div>${blog.title || apiData?.title}</div>
      </div>
    `;

    feed.item({
      title: blog.title,
      description: htmlDescription,
      url: `https://www.w3era.com/news/${blog.category.category_slug}/${blog.slug_link}`,
      guid: `https://www.w3era.com/news/${blog.category.category_slug}/${blog.slug_link}/`,
      date: blog.blog_date,
      author: blog.author.name,
    });
  });

  // Generate XML feed
  const rssFeed = feed.xml({ indent: true });
  const cleanedRssFeed = rssFeed.replace(/^<\?xml version="1\.0" encoding="UTF-8"\?>\s*/, '');

  return new Response(cleanedRssFeed, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
    },
  });
}
