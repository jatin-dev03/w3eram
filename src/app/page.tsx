import type { Metadata } from "next";
import { fetchMeta } from "@/app/action";
import HomeV2View from "@/components/v2/HomeV2View";

export default async function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: "W3era",
        url: "https://www.w3era.com/",
        logo: "https://www.w3era.com/media/images/svg_logo_main.svg",
        sameAs: [
          "https://www.facebook.com/w3eradigital",
          "https://x.com/w3eradigital",
          "https://www.linkedin.com/company/w3eradigital/",
          "https://www.instagram.com/w3eradigital/",
          "https://in.pinterest.com/w3eraofficial/",
          "https://www.youtube.com/@W3eradigital",
        ],
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+91-7073197281",
          contactType: "Service",
        },
      },
      {
        "@type": "WebSite",
        name: "W3era",
        url: "https://www.w3era.com",
      },
      {
        "@type": "WebPage",
        name: "Top-Rated Search Engine marketing Company | SEO & SEM Solutions",
        url: "https://www.w3era.com/",
        description:
          "Partner with W3era for high-impact SEM Agency. From SEO to analytics, our SEM Company deliver custom strategies that attract traffic & convert leads.",
        publisher: {
          "@type": "Organization",
          name: "W3era",
        },
        inLanguage: "en",
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: "https://www.w3era.com/media/images/svg_logo_main.svg",
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: "What is Search Engine Marketing (SEM), and how can it help my business?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Search Engine Marketing (SEM) is a powerful combination of SEO and paid advertising strategies, like Google Ads, designed to increase your website's visibility in search engine results.",
            },
          },
          {
            "@type": "Question",
            name: "How is W3era different from other SEM companies?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "W3era combines 15+ years of hands-on experience with proprietary tools like Wranker to deliver transparent, data-driven results.",
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        id="home_schema"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
        }}
      />
      <HomeV2View />
    </>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  try {
    const metaData = await fetchMeta("/");
    return {
      alternates: { canonical: "https://www.w3era.com/" },
      title: metaData?.title || "W3era® | Performance Driven Digital Marketing Company",
      description:
        metaData?.description ||
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
      keywords: metaData?.keywords || "",
      openGraph: metaData?.openGraph
        ? {
            title: metaData.openGraph.title,
            description: metaData.openGraph.description,
            type: metaData.openGraph.type,
            url: metaData.openGraph.url,
            siteName: metaData.openGraph.siteName,
            images: metaData.openGraph.images?.map((image: any) => ({
              url: image?.url,
              width: parseInt(image?.width),
              height: parseInt(image?.height),
              alt: image?.alt,
            })),
            locale: metaData.openGraph.locale,
            authors: metaData.openGraph.authors || [],
            publishedTime: metaData.openGraph.publishedTime || "",
          }
        : undefined,
      robots: {
        index: metaData?.robots?.index ?? true,
        follow: metaData?.robots?.follow ?? true,
      },
      twitter: metaData?.twitter
        ? {
            card: metaData.twitter.card,
            title: metaData.twitter.title,
            description: metaData.twitter.description,
            creator: metaData.twitter.creator,
            images: metaData.twitter.images,
          }
        : undefined,
    };
  } catch {
    return {
      alternates: { canonical: "https://www.w3era.com/" },
      title: "W3era® | Performance Driven Digital Marketing Company",
      description:
        "A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.",
    };
  }
}
