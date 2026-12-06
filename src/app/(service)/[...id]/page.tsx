import React from 'react'
import { getServicePackage } from "@/lib/service-package";
import ServicePackage from '@/components/Pages/seo-service-page'
import { fetchMeta } from "@/app/action";
import { Suspense } from 'react'
import Header from '@/components/CommonComponent/header'
import DeferredFooter from '@/components/CommonComponent/DeferredFooter'
import DownNavbar from '@/components/CommonComponent/DownNavbar'
import Navbar from '@/components/CommonComponent/navbar'
import fetchData from "@/app/fetchData"
import * as cheerio from "cheerio";
import { notFound } from "next/navigation";
import { htmlContent, toHtmlString } from "@/util/html";
import { BASE_URL } from '@/util/api';
import { readStaticRoutes, getStaticEndpoint } from '@/lib/static-data';

export const dynamic = 'force-static';

export async function generateStaticParams() {
  const routes = readStaticRoutes();
  return routes.serviceSlugs.map((slug) => ({
    id: slug.split('/'),
  }));
}

async function SchemaScript({ params }: any) {
  const slug = `${params}`; 


  const metaData = await fetchMeta(`${slug}`);
  const schemaData = metaData?.scripts?.[0]?.content
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={htmlContent(JSON.stringify(schemaData) || '')}
    />
  )
}
function projectServicePackageData(raw: any) {
  if (!raw || typeof raw !== "object") return raw;

  // Prune tags to only the fields consumed by LearnMoreSidebar
  const prunedTags = Array.isArray(raw.tags)
    ? raw.tags.map((t: any) => ({
        id: t?.id,
        tag: t?.tag,
        page: t?.page,
        slug_link: t?.slug_link,
        title: t?.title,
        category: t?.category
          ? {
              category_slug: t.category.category_slug,
              name: t.category.name,
            }
          : undefined,
      }))
    : raw.tags;

  return {
    ...raw,
    tags: prunedTags,
  };
}

const Page = async (props: any) => {
  const params = await props.params;
  

  const slug = params.id.join('/');

  const isInvalidServiceSlug =
    slug.startsWith("media/") ||
    slug.startsWith(".well-known") ||
    /\.(png|jpe?g|webp|svg|gif|ico|json|txt|xml)$/i.test(slug);

  if (isInvalidServiceSlug) {
    notFound();
  }

  const isCompany = slug.includes("seo/company");
  const isServicesOrCompany = slug.includes("seo/company") || slug.includes("seo/services");
  const isExactCompanyOrServices = ["seo/company", "seo/services"].includes(slug.replace(/\/+$/, ""));
  const locationPart = slug.split("/").pop();

  // Run independent SSR API requests concurrently
  const servicePackagePromise = getServicePackage(slug);
  const cluthPromise = fetchData('clutch', { optional: true });
  const quicklinksPromise = fetchData(`quick-link/${slug}`, { optional: true });

  const locationsPromise = isExactCompanyOrServices
    ? getStaticEndpoint("location/seo-company/").catch(() => null)
    : Promise.resolve(null);

  const locationDataPromise = isServicesOrCompany && locationPart
    ? getStaticEndpoint(`location/seo-${isCompany ? "company" : "services"}-${locationPart}/`).catch(() => null)
    : Promise.resolve(null);

  const [data, cluth, quicklinks, locationData, locations] = await Promise.all([
    servicePackagePromise,
    cluthPromise,
    quicklinksPromise,
    locationDataPromise,
    locationsPromise,
  ]);

 const extractHeadings = (data:any) => {
 
  const descriptionsWithKeys = [
    { key: "aboutservice", description: data?.aboutservice?.description },
    { key: "contentsection1", description: data?.contentsection1?.description },
    { key: "contentsection2", description: data?.contentsection2?.description },
    { key: "contentsection3", description: data?.contentsection3?.description },
  ].filter(item => item.description);

  const extractedHeadings:any = [];

  const updatedData = { ...data };

  descriptionsWithKeys.forEach(({ key, description }) => {
    const $ = cheerio.load(description);

    $("h2, h3").each((_, el) => {
      const text = $(el).text().trim();
      if (!text) return;

      const slug = `${key}-${text}`
        .toLowerCase()
        .replace(/\s+/g, "-")
        .replace(/[^\w-]+/g, "")
        .replace(/^-+|-+$/g, "");

      if (!slug) return;

      $(el).attr("id", slug);
      $(el).addClass(slug);

      extractedHeadings.push({
        id: slug,
        text,
        tag: el.tagName.toUpperCase(),
      });
    });

    updatedData[key] = {
      ...updatedData[key],
      description: $("body").html() ?? description,
    };
  });

  return { updatedData, headings: extractedHeadings };
}
let updatedData, headings: any[] = [];
 
if (data?.data) {
  const result = extractHeadings(data?.data);
  updatedData = result.updatedData;
  headings = result.headings;
}

  const finalPackageData = projectServicePackageData(updatedData || data?.data);

  return (
    <div>
      <Suspense fallback={null}  >
        <SchemaScript params={slug} />
      </Suspense>
      <Header />
      <DownNavbar />
      <Navbar />
      {/* <ServicePackage
        type={data?.pagetype}
        data={data?.data}
        cluth={cluth}
        slug={`${slug}`} /> */}
      <main id="main-content">
        <ServicePackage
          type={data?.pagetype}
          data={finalPackageData}
          currency={data?.currency}
          cluth={cluth}
          quicklinks={quicklinks}
          slug={slug}
          headings={headings}
          locationData={locationData}
          locations={locations}
        />
      </main>
      <DeferredFooter />
    </div>
  )
}
export default Page
export async function generateMetadata(props: any) {
  const params = await props.params;
  const lastslug = params.id.join('/');
  const slug = `${lastslug}`;

  const isInvalidServiceSlug =
    slug.startsWith("media/") ||
    slug.startsWith(".well-known") ||
    /\.(png|jpe?g|webp|svg|gif|ico|json|txt|xml)$/i.test(slug);

  if (isInvalidServiceSlug) {
    notFound();
  }

  try {
    const metaData = await fetchMeta(`${slug}`);    
    
    // Build languages object for alternates
    const languages: Record<string, string> = {}

// Add the current page's hreflang(s) and URL
if (metaData.hreflang && (metaData.url || metaData.openGraph?.url)) {
  const baseUrl = metaData.url || metaData.openGraph?.url || "";

  // Split if multiple hreflangs like "en-us,x-default"
  const hreflangs = metaData.hreflang.split(',').map((h:any) => h.trim());

  hreflangs.forEach((lang:any) => {
    languages[lang] = baseUrl;
  });
}

// Add additional alternate URLs if they exist
if (metaData.alternates && Array.isArray(metaData.alternates)) {
  metaData.alternates.forEach((alternate: any) => {
    if (alternate.hreflang && alternate.url) {
      // Handle multiple hreflangs in alternates too
      alternate.hreflang
        .split(',')
        .map((h: string) => h.trim())
        .forEach((h: string) => {
          languages[h] = alternate.url;
        });
    }
  });
}

    return {
      title: metaData?.title || '',
      description: metaData?.description || '',
      keywords: metaData?.keywords || '',
      openGraph: metaData?.openGraph
        ? {
          type: metaData?.openGraph?.type || 'Website',
          title: metaData?.openGraph?.title || '',
          description: metaData?.openGraph?.description || '',
          url: metaData?.openGraph?.url || '',
          siteName: metaData?.openGraph?.siteName || '',
          images: metaData?.openGraph?.images?.map((image: any) => ({
            url: image?.url || '',
            width: parseInt(image?.width) || '',
            height: parseInt(image?.height) || '',
            alt: image?.alt || '',
          })) || [],
          locale: metaData?.openGraph?.locale || '',
          authors: metaData?.openGraph?.authors || [],
          publishedTime: metaData?.openGraph?.publishedTime || '',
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
          card: metaData.twitter.card || '',
          title: metaData.twitter.title || '',
          description: metaData.twitter.description || '',
          creator: metaData.twitter.creator || '',
          images: metaData.twitter.images || '',
        }
        : undefined,
      alternates: {
        languages: languages,
      },
    };
  }
  catch (error) {
    return {
      title: 'W3era® | Performance Driven Digital Marketing Company',
      description: 'A premier Digital Marketing Company, W3era® offer comprehensive services like SEO, PPC, and Web development. Schedule a free marketing consultation today.',
    };
  }
}
