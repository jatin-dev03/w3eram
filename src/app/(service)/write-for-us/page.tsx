import React from 'react'
import Link from 'next/link'
import "@/components/Pages/ServiceV2/serviceV2.css"
import ServiceHeroV2 from "@/components/Pages/ServiceV2/ServiceHeroV2"
import WriteForUsForm from "@/components/OtherComponent/writeForUsComponent/WriteForUsForm"
import ClosingCtaV2 from "@/components/v2/ClosingCtaV2"
import { htmlContent } from "@/util/html"
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import fetchData from "@/app/fetchData"
import Header from '@/components/CommonComponent/header'
import DeferredFooter from '@/components/CommonComponent/DeferredFooter'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import Navbar from '@/components/CommonComponent/navbar'

async function SchemaScript({ params}:any) {
  const  slug  = 'write-for-us';
  const metaData = await fetchMeta(`${slug}`);
  const schemaData = metaData?.scripts?.[0]?.content
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) ?? '{}' }}
    />
  )
}
const Page = async() => {
  const data = await fetchData(`service-package/write-for-us`);
  const pageData = data?.data || data;

  const breadcrumb = (
    <>
      <Link href="/" className="text-[#1090D0] hover:underline font-medium">
        Home
      </Link>
      <span aria-hidden="true" className="text-slate-400">/</span>
      <span className="text-[#333333] font-medium">Write for Us</span>
    </>
  );

  return (
    <div>
      <Suspense fallback={null}>
        <SchemaScript />
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      <div className="w3-svc-root">
        <main id="main-content">
          {pageData && (
            <>
              <ServiceHeroV2
                title={pageData.title || "Write for Us – Contribute to W3Era"}
                description={pageData.description}
                badgeText="Editorial Contributors & Guest Authors"
                primaryCtaLabel="Submit Your Pitch"
                primaryCtaHref="#service-proposal-form"
                secondaryCtaLabel="Email Editorial Team"
                secondaryCtaHref="mailto:contributor@w3era.com"
                trustPoints={[
                  "100K+ Monthly Readers",
                  "Original SEO & Marketing Insights",
                  "Fast Editorial Review",
                ]}
                breadcrumb={breadcrumb}
                rightSlot={<WriteForUsForm />}
              />
              {pageData?.contentsection1?.description && (
                <section className="bg-white py-14 sm:py-16 border-b border-slate-100">
                  <div className="w3-svc-container">
                    <div
                      className="w3-svc-prose mx-auto"
                      dangerouslySetInnerHTML={htmlContent(pageData.contentsection1.description)}
                    />
                  </div>
                </section>
              )}
              <ClosingCtaV2 />
            </>
          )}
        </main>
      </div>
      <DeferredFooter />
    </div>
  )
}
export default Page
  export async function generateMetadata({ params }: any) {
    const  slug  = 'write-for-us';
    try {
      const metaData = await fetchMeta(`${slug}`);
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
