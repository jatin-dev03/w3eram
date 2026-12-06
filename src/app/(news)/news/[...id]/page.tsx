
import React from 'react'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import Footer from '@/components/CommonComponent/footer'
import Header from '@/components/CommonComponent/header'
import Navbar from '@/components/CommonComponent/navbar'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import fetchData from "@/app/fetchData"
import NewsCategory from '@/components/Pages/NewsCategoryPage';
import NewsDetailPage from '@/components/Pages/NewsDetailPage'
import DynamicSchemaScript from '@/components/DynamicSchemaScript';
import { BASE_URL } from '@/util/api';
import { getStaticEndpoint, readStaticRoutes } from '@/lib/static-data';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return readStaticRoutes().newsParams.map((parts) => ({ id: parts }));
}

// async function SchemaScript({ params }: any) {
//   const slug = params.id.join('/');
//   // const  slug  = params?.id;
//   const metaData = await fetchMeta(`news/${slug}`);
//   const schemaData = metaData?.scripts?.[0]?.content

//   return (
//     <script
//       type="application/ld+json"
//       dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
//     />
//   )
// }

async function SchemaScript({ schemaData }: any) {
  if (!schemaData) {
    return null
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
    />
  )
}



const Page = async (props: any) => {
  const params = await props.params;
  var apidata;
  var blogs
  var metadata;
  const slug = params.id.join('/');
  if (params.id.length != 1) {
    [apidata, metadata] = await Promise.all([
      fetchData(`news-details/${params.id[0]}/${params.id[1]}`),
      fetchMeta(`news/${slug}`),
    ]);
  }

  return (
    <div>
      <Suspense fallback={null}>
        <SchemaScript schemaData={metadata?.scripts[0].content} />
        {!metadata?.scripts?.[0]?.content && (
          <DynamicSchemaScript apidata={apidata} metadata={metadata} />
        )}
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      {params.id.length == 1 &&
        <NewsCategory slug={params.id[0]} />}
      {params.id.length != 1 &&
        <NewsDetailPage apidata={apidata} blogs={blogs} />}
      <Footer />
    </div>
  )
}

export default Page

async function getProfileData() {
  return (await getStaticEndpoint('news/?page=1')) ?? { results: [] };
}

export async function generateMetadata(props: any) {
  const params = await props.params;
  const slug = params.id.join('/');
  try {
    const metaData = await fetchMeta(`news/${slug}`);
    const url = metaData.slug
    return {
      title: metaData?.title || '',
      description: metaData?.description,
      keywords: metaData?.keywords || '',
      authors: metaData?.authors
        ? [{ name: metaData.authors }]
        : [],
      openGraph: metaData?.openGraph
        ? {
          type: metaData.openGraph.type || '',
          title: metaData.openGraph.title || '',
          description: metaData.openGraph.description || '',
          url: `https://www.w3era.com/${metaData.slug}/` || '',
          siteName: metaData.openGraph.siteName || '',
          images: metaData?.news?.image ??  '',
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
        }
        : undefined,
      twitter: metaData?.twitter
        ? {
          card: metaData.twitter.card || '',
          title: metaData.twitter.title || '',
          description: metaData.twitter.description || '',
          creator: metaData.twitter.creator || '',
          images: metaData?.news?.image ?? '',

        }
        : undefined,
      // alternates: {
      //   canonical: metaData?.openGraph?.url || '',
      // },
      alternates: {
        types: {
          "application/xml": `https://www.w3era.com/${url}/feed`, // Link to your RSS feed
        },
      },
    };
  }
  catch (error) {
    console.error('Error fetching meta data:', error);
    return {
      title: 'W3era® | Performance Driven Digital Marketing Company',
      description: 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
    };
  }
}
