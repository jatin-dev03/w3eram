
import React from 'react'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import Header from '@/components/CommonComponent/header'
import Footer from '@/components/CommonComponent/footer'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import Navbar from '@/components/CommonComponent/navbar'
import NewsPage from '@/components/Pages/NewsPage'

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

async function SchemaScript() {
  const metaData = await fetchMeta("news")

  
  const schemaData = metaData?.scripts?.[0]?.content
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
    />
  )
}

export const dynamic = 'force-static';

const Page = () => {
  return (
    <div>
      <Suspense fallback={null}>
        <SchemaScript />
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      <NewsPage />
      <Footer />
    </div>
  )
}
export default Page
export async function generateMetadata() {
  try {
    const metaData = await fetchMeta("news");

    const pageTitle = metaData?.title
    const pageDescription = metaData?.description
    return {
      title: pageTitle || '',
      description: pageDescription || '',
      keywords: metaData?.keywords || '',
      openGraph: metaData?.openGraph
        ? {
          type: metaData.openGraph.type || '',
          title: metaData.openGraph.title || '',
          description: metaData.openGraph.description || '',
          url: metaData.openGraph.url || '',
          siteName: metaData.openGraph.siteName || '',
          images: metaData.openGraph.images?.map((image: any) => ({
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
      alternates: {
        types: {
          "application/xml": `https://www.w3era.com/news/feed`,
        },
      },
    };
  } catch (error) {
    // //console.error('Error fetching meta data:', error);
    return {
      title: 'W3era® | Performance Driven Digital Marketing Company',
      description: 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
    };
  }
}
