import { fetchMeta } from "@/app/action";
import DownNavbar from "@/components/CommonComponent/DownNavbar";
import Footer from "@/components/CommonComponent/footer";
import Header from "@/components/CommonComponent/header";
import Navbar from "@/components/CommonComponent/navbar";
import { Suspense } from "react";
import fetchData from "@/app/fetchData";
import SingleAuthorProfile from "./singleAuthor";
import { readStaticRoutes, getStaticEndpoint } from "@/lib/static-data";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return readStaticRoutes().authorSlugs.map((slug) => ({ slug }));
}

async function SchemaScript({ params }: { params: { slug: string } }) {
  const metaData = await fetchMeta(`authors/${params.slug}`);
  const schemaData = metaData?.scripts?.[0]?.content;
  if (!schemaData) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || '' }}
    />
  );
}

const Page = async (props: { params: Promise<{ slug: string }> }) => {
  const params = await props.params;

  let authorsData = await fetchData(`author-details/${params.slug}`);
  if (!authorsData || !authorsData.name) {
    const allAuthors = await getStaticEndpoint("authors/").catch(() => null);
    const list = Array.isArray(allAuthors) ? allAuthors : allAuthors?.results || [];
    const matched = list.find((a: any) => a?.slug === params.slug);
    const formattedName = params.slug
      .split("-")
      .map((w: string) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    authorsData = matched || {
      name: formattedName,
      designation: "SEO & Digital Marketing Contributor",
      slug: params.slug,
      description: `Articles and search marketing insights contributed by ${formattedName} at W3Era.`,
      blogs: [],
    };
  }

  return (
    <div>
      <Suspense fallback={null}>
      <SchemaScript params={params} />  
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      <SingleAuthorProfile authorsData={authorsData} />
      <Footer />
    </div>
  );
};
export default Page;

export async function generateMetadata(props: { params: Promise<{ slug: string }> }) {
  const params = await props.params;
  try {
    const metaData = await fetchMeta(`authors/${params.slug}`);
    return {
      title: metaData?.title || "",
      description: metaData?.description || "",
      keywords: metaData?.keywords || "",

      openGraph: metaData?.openGraph
        ? {
            type: metaData.openGraph.type || "",
            title: metaData.openGraph.title || "",
            description: metaData.openGraph.description || "",
            url: metaData.openGraph.url || "",
            siteName: metaData.openGraph.siteName || "",
            images:
              metaData.openGraph.images?.map((image: any) => ({
                url: image?.url || "",
                width: parseInt(image?.width) || "",
                height: parseInt(image?.height) || "",
                alt: image?.alt || "",
              })) || [],
            locale: metaData.openGraph.locale || "",
            authors: metaData.openGraph.authors || [],
            publishedTime: metaData.openGraph.publishedTime || "",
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
            card: metaData.twitter.card || "",
            title: metaData.twitter.title || "",
            description: metaData.twitter.description || "",
            creator: metaData.twitter.creator || "",
            images: metaData.twitter.images || "",
          }
        : undefined,
      // alternates: {
      //   canonical: metaData?.openGraph?.url || '',
      // },
    };
  } catch (error) {
    // //console.error('Error fetching meta data:', error);
    return {
      title: "W3era® | Performance Driven Digital Marketing Company",
      description:
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
    };
  }
}
