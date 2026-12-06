import dynamic from "next/dynamic";
import { Suspense } from "react";
import "@/app/v2/v2.css";
import { getBasicDetails } from "@/lib/basic-details";
import { getStaticEndpoint } from "@/lib/static-data";
import HomeStyleRegistry from "@/components/Home/HomeStyleRegistry";
import Header from "@/components/CommonComponent/header";
import Navbar from "@/components/CommonComponent/navbar";
import HeroV2 from "@/components/v2/HeroV2";
import ClientTrustV2 from "@/components/v2/ClientTrustV2";
import AwardsShowcaseV2 from "@/components/v2/AwardsShowcaseV2";
import ConnectedStrategyV2 from "@/components/v2/ConnectedStrategyV2";
import ServicesShowcaseV2 from "@/components/v2/ServicesShowcaseV2";
import ThreeConnectedPillarsV2 from "@/components/v2/ThreeConnectedPillarsV2";
import WrankerShowcaseV2 from "@/components/v2/WrankerShowcaseV2";
import CaseStudiesV2 from "@/components/v2/CaseStudiesV2";
import PricingSectionV2 from "@/components/v2/PricingSectionV2";
import TestimonialsV2 from "@/components/v2/TestimonialsV2";
import CompanyAndProcessV2 from "@/components/v2/CompanyAndProcessV2";
import BlogsAndFaqV2 from "@/components/v2/BlogsAndFaqV2";
import ClosingCtaV2 from "@/components/v2/ClosingCtaV2";

const DownNavbar = dynamic(
  () => import("@/components/CommonComponent/DownNavbar"),
  {
    loading: () => <div className="h-16 bg-gray-100 animate-pulse" />,
  },
);

const Footer = dynamic(() => import("@/components/CommonComponent/footer"), {
  loading: () => <div className="h-96 bg-gray-100 animate-pulse" />,
});

async function getHomeDataSafe() {
  try {
    return await getStaticEndpoint("home/");
  } catch {
    return null;
  }
}

function trimArticles(items?: any[]) {
  return items?.slice(0, 3).map((item) => ({
    blog_date: item.blog_date,
    image: item.image,
    image_alt: item.image_alt,
    title: item.title,
    summary: item.summary,
    slug_link: item.slug_link,
    category: item.category
      ? {
          name: item.category.name,
          category_slug: item.category.category_slug,
        }
      : undefined,
  }));
}

/**
 * Complete W3Era V2 homepage experience powered by build-time static snapshots.
 * Shared by both the primary root route ("/") and the optional "/v2" compatibility route.
 */
export default async function HomeV2View() {
  const [apidata, basicDetailsData] = await Promise.all([
    getHomeDataSafe(),
    getBasicDetails().catch(() => null),
  ]);

  const basicDetails = basicDetailsData?.basic_details?.[0];
  const valuedClients = apidata?.valued_client?.[0]?.cards;
  const provenResults = apidata?.proven_result;
  const videoStories = apidata?.clients_say?.[0]?.cards;
  const employees = apidata?.ouremployees;
  const blogs = trimArticles(apidata?.blog);
  const faqs = apidata?.marketing_agency;

  return (
    <HomeStyleRegistry>
      <a
        href="#v2-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#1090D0] focus:text-white focus:rounded-lg focus:font-semibold"
      >
        Skip to main content
      </a>

      {/* Exact Main Header + Navbar */}
      <Header />
      <Suspense fallback={<div className="h-16 bg-gray-100 animate-pulse" />}>
        <DownNavbar />
      </Suspense>
      <Navbar />

      {/* V2 Redesigned Body */}
      <div className="w3-v2-root">
        <main id="v2-main-content">
          <HeroV2 />
          <ClientTrustV2 apiClients={valuedClients} layout="marquee" showHeader={false} />
          <AwardsShowcaseV2 />
          <CaseStudiesV2 provenResults={provenResults} />
          <ServicesShowcaseV2 />
          <ThreeConnectedPillarsV2 />
          <ConnectedStrategyV2 />
          <WrankerShowcaseV2 />
          <TestimonialsV2 videoStories={videoStories} />
          <CompanyAndProcessV2 employees={employees} />
          <PricingSectionV2 />
          <BlogsAndFaqV2 blogs={blogs} faqs={faqs} />
          <ClosingCtaV2 phone={basicDetails?.phonenumber} />
        </main>
      </div>

      {/* Exact Main Footer */}
      <Suspense fallback={<div className="h-96 bg-gray-100 animate-pulse" />}>
        <Footer />
      </Suspense>
    </HomeStyleRegistry>
  );
}
