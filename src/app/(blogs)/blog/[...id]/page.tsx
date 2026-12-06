import BlogCategory from "@/components/Pages/BlogCategoryPage";
import { fetchMeta } from "@/app/action";
import { Suspense } from "react";
import Footer from "@/components/CommonComponent/footer";
import Header from "@/components/CommonComponent/header";
import Navbar from "@/components/CommonComponent/navbar";
import DownNavbar from "@/components/CommonComponent/DownNavbar";
import fetchData from "@/app/fetchData";
import { BASE_URL } from "@/util/api";
import BlogDetailPage from "@/components/Pages/BlogDetailPage";
import DynamicSchemaScript from "@/components/DynamicSchemaScript";
import {
  getBlogBannerStyle,
  transformBlogBodyHtml,
} from "@/lib/blog";
import type { BlogHeading } from "@/lib/blog";
import { notFound } from "next/navigation";
import { getStaticEndpoint, readStaticRoutes } from "@/lib/static-data";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return readStaticRoutes().blogParams.map((parts) => ({ id: parts }));
}

async function SchemaScript({ schemaData }: any) {
  if (!schemaData) {
    return null;
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || "" }}
    />
  );
}

const Page = async (props: any) => {
  const params = await props.params;
  if (!params?.id || params.id.length > 2) {
    notFound();
  }
  let apidata;
  let metadata;
  let blogs;
  let descriton;
  let totalBlogs;
  let results;
  let contentHtml = "";
  let headings: BlogHeading[] = [];
  const slug = params.id.join("/");
  const page = 1;
  const articleUrl = `https://www.w3era.com/blog/${slug}/`;
  const bannerStyle = getBlogBannerStyle(slug);

  if (params.id.length != 1) {
    [apidata, metadata] = await Promise.all([
      fetchData(`blog-details/${params.id[0]}/${params.id[1]}`),
      fetchMeta(`blog/${slug}`),
    ]);

    if (!apidata) {
      notFound();
    }

    const transformedBody = transformBlogBodyHtml(apidata?.body);
    contentHtml = transformedBody.html;
    headings = transformedBody.headings;
  }

  if (params.id.length == 1) {
    const [apidataCat, categoryMetadata] = await Promise.all([
      getStaticEndpoint(`blogs/?category=${params.id[0]}&page=${page}`),
      fetchMeta(`blog/${slug}`),
    ]);

    metadata = categoryMetadata;

    const normalizedCategorySlug = categoryMetadata?.slug?.replace(
      /^\/+|\/+$/g,
      "",
    );
    if (
      !apidataCat ||
      !categoryMetadata ||
      categoryMetadata.slug === "home" ||
      normalizedCategorySlug !== `blog/${slug}`
    ) {
      notFound();
    }

    results = apidataCat?.results;
    blogs = apidataCat?.results.blogs;
    descriton = apidataCat.results.category_details;
    totalBlogs = apidataCat.count;
  }

  return (
    <div>
      <Suspense fallback={null}>
        <SchemaScript schemaData={metadata?.scripts?.[0]?.content} />
        {metadata && !metadata?.scripts?.[0]?.content && (
          <DynamicSchemaScript apidata={apidata} metadata={metadata} />
        )}
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      {params.id.length == 1 && (
        <BlogCategory
          slug={params.id[0]}
          results={results}
          blog={blogs}
          descripton={descriton}
          totalBlogs={totalBlogs}
          currentPage={page}
        />
      )}
      {params.id.length != 1 && (
        <BlogDetailPage
          apidata={apidata}
          blogs={blogs}
          contentHtml={contentHtml}
          headings={headings}
          articleUrl={articleUrl}
          bannerStyle={bannerStyle}
        />
      )}
      <Footer />
    </div>
  );
};
export default Page;
export async function generateMetadata(props: any) {
  const params = await props.params;
  if (!params?.id || params.id.length > 2) {
    notFound();
  }

  const slug = params.id.join("/");

  try {
    const metaData = await fetchMeta(`blog/${slug}`);

    const normalizedSlug = metaData?.slug?.replace(/^\/+|\/+$/g, "");
    if (
      !metaData ||
      metaData.slug === "home" ||
      normalizedSlug !== `blog/${slug}`
    ) {
      notFound();
    }

    const url = metaData.slug;

    return {
      title: metaData?.title || "",
      description: metaData?.description,
      keywords: metaData?.keywords || "",
      authors: metaData?.authors ? [{ name: metaData?.authors }] : [],
      openGraph: metaData?.openGraph
        ? {
            type: metaData?.openGraph?.type || "",
            title: metaData?.openGraph.title || "",
            description: metaData?.openGraph.description || "",
            url: `https://www.w3era.com/${metaData?.slug}/` || "",
            siteName: metaData?.openGraph?.siteName || "",
            images: metaData?.blog?.image || "",
            locale: metaData?.openGraph?.locale || "",
            authors: metaData?.openGraph?.authors || [],
            publishedTime: metaData?.openGraph?.publishedTime || "",
          }
        : undefined,
      robots: {
        index: metaData?.robots?.index ?? false,
        follow: metaData?.robots?.follow ?? false,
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
            card: metaData?.twitter?.card || "",
            title: metaData?.twitter?.title || "",
            description: metaData?.twitter?.description || "",
            creator: metaData?.twitter?.creator || "",
            images: metaData?.blog?.image || "",
          }
        : undefined,
      // alternates: {
      //   canonical: metaData?.openGraph?.url || '',
      // },
      alternates: {
        types: {
          "application/xml": `https://www.w3era.com/${url}/feed`,
        },
      },
    };
  } catch (error: any) {
    if (
      error?.digest === "NEXT_NOT_FOUND" ||
      error?.message === "NEXT_NOT_FOUND"
    ) {
      throw error;
    }

    console.log(error);

    return {
      title: "W3era® | Performance Driven Digital Marketing Company",
      description:
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
    };
  }
}
