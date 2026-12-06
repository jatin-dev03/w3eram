import React, { Suspense } from 'react'
import BlogCategory from '@/components/Pages/BlogCategoryPage'
import { fetchMeta } from "@/app/action";
import Footer from '@/components/CommonComponent/footer'
import Header from '@/components/CommonComponent/header'
import Navbar from '@/components/CommonComponent/navbar'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import fetchData from "@/app/fetchData"
import { BASE_URL } from '@/util/api';
// import BlogDetailPage from '@/components/Pages/BlogDetailPage';
import MentionDetailPage from '../../../components/Pages/MentionDetailPage';
import DynamicSchemaScript from '@/components/DynamicSchemaScript';
import { getStaticEndpoint, readStaticRoutes } from '@/lib/static-data';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  return readStaticRoutes().mentionParams.map((parts) => ({ id: parts }));
}

async function SchemaScript({ schemaData }: any) {
  if (!schemaData) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
    />
  );
}

const Page = async (props: any) => {
  const searchParams = await props.searchParams;
  const params = await props.params;
  let apidata;
  let metadata;
  let blogs;
  let descriton;
  let totalBlogs;
  let results;

  const slug = params.id.join('/');
  const page = parseInt(searchParams?.page || "1", 10);



  // If only one slug (mention detail)
  if (params.id.length === 1) {
    try {
      const res = await fetch(`${BASE_URL}mention-data/${params.id[0]}/`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        console.log("Failed to fetch mention data");
      }
      apidata = await res.json();
      metadata = await fetchMeta(`mentions/${slug}`);

      blogs = await getProfileData();

    } catch (err) {
      console.log("Error fetching mention data:", err);
    }
  }

  if (params.id.length > 1) {
    try {
      const res = await fetch(`${BASE_URL}mention-data/${params.id[1]}/`, {
        cache: 'no-store',
      });
      if (!res.ok) {
        console.log("Failed to fetch mention category data");
      }
      const catData = await res.json();
      results = catData;
      blogs = catData;
      descriton = "Mention category details";
      totalBlogs = catData?.length || 0;
      metadata = await fetchMeta(`mentions/${slug}`);
    } catch (err) {
      console.log("Error fetching mention category data:", err);
    }
  }

  return (
    <div>
      <Suspense fallback={null}>
        <SchemaScript schemaData={metadata?.scripts?.[0]?.content} />
        {!metadata?.scripts?.[0]?.content && (
          <DynamicSchemaScript apidata={apidata} metadata={metadata} />
        )}
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />

      {params.id.length > 1 && (
        <BlogCategory
          slug={params.id[0]}
          results={results}
          blog={blogs}
          descripton={descriton}
          totalBlogs={totalBlogs}
          currentPage={page}
        />
      )}

      {params.id.length === 1 && (
        <MentionDetailPage
          apidata={{
            ...(Array.isArray(apidata) ? apidata[0] : apidata),
            blog_faq: apidata?.blog_faq || [],     // keeps FAQ section visible but empty
            faq_title: apidata?.faq_title,          // shows title even if empty
            tag_blogs: apidata?.tag_blogs || [],    // keeps Tag UI visible
          }}
          blogs={blogs} 
        />
      )}


      <Footer />
    </div>
  );
};

export default Page;

// -------- Helper for profile-like data (optional) ----------
async function getProfileData() {
  const res = await fetch(`${BASE_URL}mention-data/`, { cache: "no-store" });
  if (!res.ok) throw new Error('Failed to fetch mention data');
  return res.json();
}

// -------- Metadata generation for SEO ----------
export async function generateMetadata(props: any) {
  const params = await props.params;
  const slug = params.id.join('/');

  try {
    const metaData = await fetchMeta(`mentions/${slug}`);
    const url = metaData?.slug || slug;

    return {
      title: metaData?.title || 'W3era Mentions',
      description: metaData?.description || 'Discover W3era mentions and features.',
      keywords: metaData?.keywords || '',
      authors: metaData?.authors ? [{ name: metaData?.authors }] : [],
      openGraph: metaData?.openGraph
        ? {
            type: metaData?.openGraph?.type || 'article',
            title: metaData?.openGraph.title || metaData?.title,
            description: metaData?.openGraph.description || metaData?.description,
            url: `https://www.w3era.com/mentions/${url}/`,
            siteName: metaData?.openGraph?.siteName || 'W3era',
            images: metaData?.blog?.image || '',
            locale: metaData?.openGraph?.locale || 'en_US',
            authors: metaData?.openGraph?.authors || [],
            publishedTime: metaData?.openGraph?.publishedTime || '',
          }
        : undefined,
      robots: {
        index: metaData?.robots?.index ?? true,
        follow: metaData?.robots?.follow ?? true,
      },
      icons: metaData?.icons
        ? {
            icon: [
              {
                url: metaData?.icons?.icon,
                sizes: "32x32",
                type: "image/png",
              },
              {
                url: metaData?.icons?.icon,
                sizes: "192x192",
                type: "image/png",
              },
            ],
            shortcut: metaData?.icons?.shortcut,
            apple: metaData?.icons?.apple,
          }
        : undefined,
      twitter: metaData?.twitter
        ? {
            card: metaData?.twitter?.card || '',
            title: metaData?.twitter?.title || '',
            description: metaData?.twitter?.description || '',
            creator: metaData?.twitter?.creator || '',
            images: metaData?.blog?.image || '',
          }
        : undefined,
      alternates: {
        types: {
          "application/xml": `https://www.w3era.com/${url}/feed`,
        },
      },
    };
  } catch (error) {
    console.log(error);
    return {
      title: 'W3era® | Performance Driven Digital Marketing Company',
      description:
        'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
    };
  }
}
