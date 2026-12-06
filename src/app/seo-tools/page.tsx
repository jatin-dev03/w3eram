
import React from 'react'
import ToolPage from '@/components/Pages/ToolPage'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import Header from '@/components/CommonComponent/header'
import Footer from '@/components/CommonComponent/footer'
import { getStaticEndpoint } from '@/lib/static-data';
import { BASE_URL } from '@/util/api';
import DownNavbar from '@/components/CommonComponent/DownNavbar';
import Navbar from '@/components/CommonComponent/navbar';
async function SchemaScript() {
  const metaData = await fetchMeta("seo-tools")
  const schemaData = metaData?.scripts?.[0]?.content
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData)||'' }}
    />
  )
}
async function getHomeData(slug: string) {
  const cached = await getStaticEndpoint(`${slug}/`).catch(() => null);
  if (cached) return cached;
  try {
    const res = await fetch(`${BASE_URL}${slug}/`, { cache: 'force-cache' });
    return res.ok ? res.json() : null;
  } catch {
    return null;
  }
}
  const Page = async() => {
  const tools=await getHomeData('tools')
  const body=await getHomeData('tools-body')
  return (
    <div>
         <Suspense fallback={null}>
        <SchemaScript />
      </Suspense>
      <Header />
          <DownNavbar/>
          <Navbar />
        <ToolPage body={body} tools={tools} />
        <Footer />
    </div>
  )
}
export default Page
  export async function generateMetadata() {
    try {
      const metaData = await fetchMeta("seo-tools");
      return {
        title: metaData?.title || '',
        description: metaData?.description || '',
        keywords: metaData?.keywords ||'',
        openGraph: metaData?.openGraph
          ? {
              type: metaData.openGraph.type || '',
              title: metaData.openGraph.title || '',
              description: metaData.openGraph.description || '',
              url: metaData.openGraph.url || '',
              siteName: metaData.openGraph.siteName || '',
              images: metaData.openGraph.images?.map((image:any) => ({
                url: image?.url || '',
                width: parseInt(image?.width) || '',
                height: parseInt(image?.height) || '',
                alt: image?.alt || '',
              })) || [],
              locale: metaData.openGraph.locale || '',
              authors: metaData.openGraph.authors || [], 
              publishedTime: metaData.openGraph.publishedTime || '',
            }
          : undefined,
        robots: {
          index: metaData?.robots?.index ?? false, // Default to true if not provided
          follow: metaData?.robots?.follow ?? false,
        },
        icons: metaData?.icons
        ? {
          // icon: metaData.icons.icon,
          icon: [
            {
              url: metaData.icons.icon,
              sizes: "32x32",
              type: "image/png",
            },
            {
              url: metaData.icons.icon,
              sizes: "192x192",
              type: "image/png",
            },
          ],
          shortcut: metaData.icons.shortcut,
          apple: metaData.icons.apple,
          // other: [
          //   {
          //     rel: "msapplication-TileImage",
          //     url: metaData.icons.apple,
          //   },
          // ],
        }
        : undefined,
        twitter: metaData?.twitter
          ? {
              card: metaData.twitter.card || '',
              title: metaData.twitter.title || '',
              description: metaData.twitter.description || '',
              creator: metaData.twitter.creator || '',
              images: metaData.twitter.images || '',
            }
          : undefined,
        // alternates: {
        //   canonical: metaData?.openGraph?.url || '',
        // },
      };
    } catch (error) {
      // //console.error('Error fetching meta data:', error);
      return {
        title: 'W3era® | Performance Driven Digital Marketing Company',
        description: 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
      };
    }
  }
  