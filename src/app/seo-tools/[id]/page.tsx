import React from 'react';
import ToolInnerPage from '@/components/Pages/ToolInnerPage';
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import fetchData from "@/app/fetchData"
import { BASE_URL } from '@/util/api';
import { notFound } from "next/navigation";
import Header from '@/components/CommonComponent/header'
import Footer from '@/components/CommonComponent/footer'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import Navbar from '@/components/CommonComponent/navbar'
import { getStaticEndpoint, readStaticRoutes } from '@/lib/static-data';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return readStaticRoutes().toolSlugs.map((id) => ({ id }));
}

async function getHomeData(slug: string) {
  const data = await getStaticEndpoint(`tools/${slug}/`);
  if (!data) {
    notFound();
  }
  return data;
}
async function SchemaScript({ params}:any) {
  const  slug  = params?.id;
  const metaData = await fetchMeta(`seo-tools/${slug}`);
  const schemaData = metaData?.scripts?.[0]?.content
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) ||'' }}
    />
  )
}
const Page =async (props: any) => {
  const params = await props.params;
  const tools_body = await getHomeData(params.id);
  const tools=await fetchData ('tools')
  return (
    <div>
        <Suspense fallback={null}>
        <SchemaScript params={params} />
      </Suspense>
      <Header/>
 
          <DownNavbar/>
          <Navbar />
          
      <ToolInnerPage  tools={tools} tools_body={tools_body} />
      <Footer />
    </div>
  );
};
export default Page;
// Generate metadata for the page based on the dynamic slug
export async function generateMetadata(props: any) {
  const params = await props.params;
  const  slug  = params?.id;
  try {
    const metaData = await fetchMeta(`seo-tools/${slug}`);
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
      // icons: metaData?.icons
      //   ? {
      //       icon: metaData.icons.icon || '',
      //       shortcut: metaData.icons.shortcut || '',
      //       apple: metaData.icons.apple || '',
      //     }
      //   : undefined,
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
