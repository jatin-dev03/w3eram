import React from 'react'
import ServicePageV2View from '@/components/Pages/ServiceV2/ServicePageV2View'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import fetchData from "@/app/fetchData"
import Header from '@/components/CommonComponent/header'
import DeferredFooter from '@/components/CommonComponent/DeferredFooter'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import Navbar from '@/components/CommonComponent/navbar'

async function SchemaScript({ params}:any) {
  const  slug  = 'seo';
  const metaData = await fetchMeta(`${slug}`);
  const schemaData = metaData?.scripts?.[0]?.content
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) ?? '{}' }}
    />
  )
}
const Page = async({params}: any) => {
  const data = await fetchData(`service-package/seo`);



  // Initialize additional variables
  let cluth = null;
  // let quicklinks = null;
  // If pagetype is not 'other', fetch additional data
  if (data?.pagetype !== 'other') {
    cluth = await fetchData('clutch', { optional: true });
  }
  
  return (
    <div>
        <Suspense fallback={null}>
        <SchemaScript />
      </Suspense>
      <Header />
      
          <DownNavbar/>
          <Navbar />
      <main id="main-content">
        {(data || cluth) && (
          <ServicePageV2View
            type="service"
            data={data?.data || data}
            cluth={cluth}
            slug="seo"
          />
        )}
      </main>
      <DeferredFooter />
    </div>
  )
}
export default Page
  export async function generateMetadata({ params }: any) {
    const  slug  = 'seo';
    try {
      const metaData = await fetchMeta(`${slug}`);


      console.log("metaData seo page",metaData)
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
