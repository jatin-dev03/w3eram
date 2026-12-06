import BlogPage from "@/components/Pages/BlogsPage"
import { fetchMeta } from "@/app/action"
import { Suspense } from "react"
import Header from "@/components/CommonComponent/header"
import Footer from "@/components/CommonComponent/footer"
import DownNavbar from "@/components/CommonComponent/DownNavbar"
import Navbar from "@/components/CommonComponent/navbar"
import { notFound } from "next/navigation"
import { fetchBlogListing, projectBlogListingForClient } from "@/lib/blog"
import { readStaticRoutes } from "@/lib/static-data"

export const dynamic = "force-static";

export async function generateStaticParams() {
  return readStaticRoutes().blogPageNumbers.map((pageNumber) => ({ pageNumber }));
}

type Props = {
  params: Promise<{ pageNumber: string }>
}

async function SchemaScript() {
  const metaData = await fetchMeta("blog")
  const schemaData = metaData?.scripts?.[0]?.content
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) || "" }} />
}

const Page = async ({ params }: Props) => {
  const { pageNumber } = await params
  const currentPage = Number.parseInt(pageNumber)

  // Validate page number
  if (isNaN(currentPage) || currentPage < 1) {
    notFound()
  }

  const rawBlogData = await fetchBlogListing(currentPage)
  const blogData = projectBlogListingForClient(rawBlogData)

  return (
    <div>
      <Suspense fallback={null}>
        <SchemaScript />
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      <BlogPage blogData={blogData} currentPage={currentPage} />
      <Footer />
    </div>
  )
}

export default Page

export async function generateMetadata({ params }: Props) {
  try {
    const { pageNumber } = await params
    const currentPage = Number.parseInt(pageNumber)

    if (isNaN(currentPage) || currentPage < 1) {
      notFound()
    }

    const metaData = await fetchMeta(`blog/page/${pageNumber}`)
    const baseTitle = metaData?.title || "W3era Blog"
    const baseDescription = metaData?.description || "Expert Search Marketing Insights"

    const pageTitle = `W3era Blog – Page ${currentPage} | ${baseTitle}`
    const pageDescription = `${baseDescription} - Page ${currentPage}`

    return {
      title: pageTitle,
      description: pageDescription,
      keywords: metaData?.keywords || "",
      openGraph: metaData?.openGraph
        ? {
            type: metaData.openGraph.type || "",
            title: pageTitle,
            description: pageDescription,
            url: `https://www.w3era.com/blog/page/${currentPage}`,
            siteName: metaData.openGraph.siteName || "",
            images:
              metaData.openGraph.images?.map((image: any) => ({
                url: image?.url || "",
                width: Number.parseInt(image?.width) || "",
                height: Number.parseInt(image?.height) || "",
                alt: image?.alt || "",
              })) || [],
            locale: metaData.openGraph.locale || "",
            authors: metaData.openGraph.authors || [],
            publishedTime: metaData.openGraph.publishedTime || "",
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
            card: metaData.twitter.card || "",
            title: pageTitle,
            description: pageDescription,
            creator: metaData.twitter.creator || "",
            images: metaData.twitter.images || "",
          }
        : undefined,
      alternates: {
        types: {
          "application/xml": `https://www.w3era.com/blog/feed`,
        },
      },
    }
  } catch (error) {
    return {
      title: "W3era® | Performance Driven Digital Marketing Company",
      description:
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
    }
  }
}
