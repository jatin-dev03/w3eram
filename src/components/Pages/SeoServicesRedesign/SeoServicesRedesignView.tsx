"use client";

import React from "react";
import "./seoServices.css";
import SeoServicesHero from "./SeoServicesHero";
import SeoServicesTrustBar from "./SeoServicesTrustBar";
import SeoCoreServicesSection from "./SeoCoreServicesSection";
import WrankerShowcaseV2 from "@/components/v2/WrankerShowcaseV2";
import SeoMethodologyAndProof from "./SeoMethodologyAndProof";
import SeoPricingAndCoverage from "./SeoPricingAndCoverage";
import SeoKnowledgeFaqAndCta from "./SeoKnowledgeFaqAndCta";

interface SeoServicesRedesignViewProps {
  data: any;
  cluth?: any;
  quicklinks?: any;
  locations?: any[];
  breadcrumbNode?: React.ReactNode;
}

export default function SeoServicesRedesignView({
  data,
  cluth,
  quicklinks,
  locations = [],
  breadcrumbNode,
}: SeoServicesRedesignViewProps) {
  const coreServicesData = data?.service_type?.find(
    (item: any) => item?.servicetype_formate === "formate1"
  );
  const methodologyData = data?.service_type?.find(
    (item: any) => item?.servicetype_formate === "formate2"
  );

  const whyW3eraData = Array.isArray(data?.service_card3)
    ? data.service_card3.find((item: any) => item?.card_formate === "formate3")
    : undefined;
  const industriesData = Array.isArray(data?.service_card3)
    ? data.service_card3.find((item: any) => item?.card_formate === "formate2")
    : undefined;

  const caseStudiesData = Array.isArray(data?.CaseStudies)
    ? data.CaseStudies[0]
    : data?.CaseStudies;

  const pricingPackages = Array.isArray(data?.pricing_packages)
    ? data.pricing_packages
    : [];

  return (
    <div className="w3-seo-root">
      {/* Sections 1 & 2: Conversion Hero + Trust Bar */}
      <SeoServicesHero
        title={data?.title}
        description={data?.description}
        highlightTitle={data?.highlight_title}
        highlightSubtitle={data?.highlight_subtitle}
        callHref={data?.link_url || "tel:+91-7073197281"}
        callText={data?.link_text || "Call Us Now"}
        breadcrumb={breadcrumbNode}
      />
      <SeoServicesTrustBar brands={data?.clients?.card} />

      {/* Section 3: 8 Core SEO Services */}
      <SeoCoreServicesSection
        sectionTitle={coreServicesData?.title}
        sectionSubtitle={coreServicesData?.description}
        apiCards={coreServicesData?.card}
      />

      {/* Section 4: WRanker Product Showcase (StageShow) */}
      <WrankerShowcaseV2 />

      {/* Sections 5 & 6: GROWTH Methodology, Why W3Era, Case Studies & Client Video Testimonials */}
      <SeoMethodologyAndProof
        methodologyData={methodologyData}
        whyW3eraData={whyW3eraData}
        caseStudiesData={caseStudiesData}
        clientsSayData={data?.clients_say}
        videoContentData={data?.videocontent}
      />

      {/* Sections 7 & 8: SEO Pricing Navigation, 19 Industries & Tabbed Locations */}
      <SeoPricingAndCoverage
        pricingPackages={pricingPackages}
        industriesData={industriesData}
        locations={locations}
      />

      {/* Sections 9, 10 & 11: SEO Guide, QuickLinks, FAQ Accordion, Blog & Closing CTA */}
      <SeoKnowledgeFaqAndCta
        contentSection1={data?.contentsection1}
        contentSection2={data?.contentsection2}
        quicklinks={quicklinks}
        tags={data?.tags}
        faqData={data?.service_packages_faq}
        blogPosts={data?.blog}
      />
    </div>
  );
}
