
import React from 'react'
import GetQuoteAudit from '@/components/Pages/GetFreeSeoAuditPage'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import Footer from '@/components/CommonComponent/footer'
import Header from '@/components/CommonComponent/header'
import Navbar from '@/components/CommonComponent/navbar'
import DownNavbar from '@/components/CommonComponent/DownNavbar'

async function SchemaScript() {
  const metaData = await fetchMeta("get-a-free-seo-audit")
  const schemaData = metaData?.scripts?.[0]?.content
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
    />
  )
}
const Page = () => {
  return (
    <div>
      <Suspense fallback={null}>
        <SchemaScript />
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      <div className="w-full bg-no-repeat bg-[url('/images/contactbanner.png')]">
        <h1 className="text-[32px] lg:text-[44px] text-center pt-12 font-bold text-white">
          Get a Free Seo Audit
        </h1>
        <div className="mx-auto xl:w-[95%] 2xl:w-[75%] px-4 py-24 flex flex-wrap md:flex-nowrap justify-center gap-8 items-start">
          <div className="bg-white p-8 xl:w-[95%] 2xl:w-[85%] mx-auto shadow-xl rounded-2xl mt-14">
            <p className="text-[24px] text-center 2xl:text-[28px] pb-5 font-semibold">
              Not sure which strategy is best for your business?
            </p>
            <span className="text-[16px] block text-center pb-4">
              Let&apos;s build a custom plan for you!
            </span>
            <GetQuoteAudit />
          </div>
        </div>
      </div>
      <Footer />

    </div>
  )
}

export default Page
export async function generateMetadata() {
  try {
    const metaData = await fetchMeta("get-a-free-seo-audit");

    return {
      title: metaData?.title || '',
      description: metaData?.description || '',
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
    };
  } catch (error) {
    // //console.error('Error fetching meta data:', error);
    return {
      title: 'W3era® | Performance Driven Digital Marketing Company',
      description: 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
    };
  }
}
