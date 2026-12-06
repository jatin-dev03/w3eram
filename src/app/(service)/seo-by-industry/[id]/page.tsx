
import React from 'react'
import SeoIndustryInnerV2View from '@/components/Pages/ServiceV2/SeoIndustryInnerV2View'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import Header from '@/components/CommonComponent/header'
import DeferredFooter from '@/components/CommonComponent/DeferredFooter'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import Navbar from '@/components/CommonComponent/navbar'
import { getStaticEndpoint, readStaticRoutes } from '@/lib/static-data';
import { notFound } from 'next/navigation';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return readStaticRoutes().industryIds.map((id) => ({ id }));
}

async function SchemaScript({ params}:any) {
  const  slug  = params?.id;
  const metaData = await fetchMeta(`seo-by-industry/${slug}`);
  const schemaData = metaData?.scripts?.[0]?.content
if(!schemaData) return null
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
    />
  )
}

async function getHomeData(slug:any) {
  const data = await getStaticEndpoint(`${slug}/`);
  if (!data) {
    notFound();
  }
  return data;
}



const Page = async (props: any) => {
  const params = await props.params;
  const data = await getHomeData(`seo-industry/${params?.id}`)
  return (
    <div>
        <Suspense fallback={null}>
        <SchemaScript params={params} />
      </Suspense>
      <Header />
      <DownNavbar/>
      <Navbar />
      <main id="main-content">
        <SeoIndustryInnerV2View data={data[0]} slug={params?.id} />
      </main>
      <DeferredFooter />

    </div>
  )
}

export default Page

  export async function generateMetadata(props: any) {
    const params = await props.params;
    const  slug  = params?.id;

    try {
      const metaData = await fetchMeta(`seo-by-industry/${slug}`);
     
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
  
  