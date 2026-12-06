"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Check,
  Globe2,
  Layers,
  MapPin,
} from "lucide-react";
import { stripHtml } from "@/components/v2/v2Data";

interface SeoPricingAndCoverageProps {
  pricingPackages?: any[];
  industriesData?: any;
  locations?: any[];
}

const VERIFIED_PACKAGE_PATHS = [
  {
    name: "General SEO Packages",
    tag: "Most Popular",
    summary:
      "Structured monthly SEO retainers covering technical fixes, on-page optimization, content, and authority building.",
    highlights: [
      "Full Technical & On-Page Audit",
      "Keyword Strategy & Content Plan",
      "Monthly Link Acquisition & Reporting",
    ],
    href: "/seo/pricing/seo-packages/",
    cta: "View SEO Packages",
  },
  {
    name: "Local SEO Packages",
    tag: "Maps & Multi-Location",
    summary:
      "Focused local visibility plans for Google Business Profile, local citations, and city-level search rankings.",
    highlights: [
      "Google Business Profile Optimization",
      "Local Citations & NAP Consistency",
      "Geo-Targeted Landing Page SEO",
    ],
    href: "/seo/pricing/local-seo-packages/",
    cta: "View Local SEO Plans",
  },
  {
    name: "E-Commerce SEO Packages",
    tag: "Store & Revenue Growth",
    summary:
      "Scalable category, product schema, and conversion-focused SEO for Shopify, WooCommerce, and Magento stores.",
    highlights: [
      "Category & Product Page Optimization",
      "Product Schema & Faceted Crawl Control",
      "High-Intent Commercial Keyword Growth",
    ],
    href: "/seo/pricing/ecommerce-seo-packages/",
    cta: "View E-Commerce Plans",
  },
  {
    name: "Small Business SEO Packages",
    tag: "Growth Starter",
    summary:
      "Cost-effective foundational SEO designed for growing businesses building sustainable organic lead pipelines.",
    highlights: [
      "Core Site Health & Speed Improvements",
      "High-Intent Service Page Targeting",
      "Transparent Monthly ROI Tracking",
    ],
    href: "/seo/pricing/small-business-seo-packages/",
    cta: "View Small Business Plans",
  },
];

function buildCityHref(rawSlug: string): string {
  let path = `/${rawSlug.replace(/-/g, "/")}`;
  if (path.startsWith("/seo/services/")) {
    const parts = path.split("/");
    if (parts.length > 4) {
      const cityParts = parts.slice(3);
      path = `/${parts[1]}/${parts[2]}/${cityParts.join("-")}/`;
    } else {
      path = `${path}/`;
    }
  } else {
    path = `${path}/`;
  }
  return path;
}

export default function SeoPricingAndCoverage({
  pricingPackages = [],
  industriesData,
  locations = [],
}: SeoPricingAndCoverageProps) {
  const industryCards = Array.isArray(industriesData?.card)
    ? industriesData.card
    : [];

  const validLocations = useMemo(
    () => (Array.isArray(locations) ? locations.filter((l) => l?.name) : []),
    [locations]
  );

  const [activeCountryIdx, setActiveCountryIdx] = useState(0);
  const [showAllIndustries, setShowAllIndustries] = useState(false);

  const visibleIndustries = showAllIndustries
    ? industryCards
    : industryCards.slice(0, 12);

  const activeCountry = validLocations[activeCountryIdx] || validLocations[0];

  return (
    <>
      {/* SECTION 7: TRANSPARENT SEO PRICING & PACKAGES NAVIGATION */}
      <section
        id="seo-pricing"
        className="w3-seo-section w3-seo-section-tint"
        aria-labelledby="seo-pricing-heading"
      >
        <div className="w3-seo-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="w3-seo-eyebrow">
                <Layers className="w-3.5 h-3.5" aria-hidden="true" />
                Flexible Retainer Options
              </span>
              <h2
                id="seo-pricing-heading"
                className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#100E2E]"
              >
                Explore SEO Packages Built Around Your Growth Stage
              </h2>
              <p className="mt-2.5 text-base text-[#4A5568]">
                Compare dedicated plans across standard, local, e-commerce, and small-business SEO — or request a custom scope tailored to your site.
              </p>
            </div>
            <Link
              href="/seo/pricing/seo-packages/"
              className="w3-seo-btn-secondary shrink-0"
            >
              Compare All SEO Packages
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VERIFIED_PACKAGE_PATHS.map((pkg, idx) => (
              <div
                key={pkg.href}
                className={`w3-seo-card p-6 flex flex-col justify-between ${
                  idx === 0 ? "border-[#1090D0] ring-1 ring-[#1090D0]/20" : ""
                }`}
              >
                <div>
                  <span
                    className={`inline-block text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${
                      idx === 0
                        ? "bg-[#1090D0] text-white"
                        : "bg-[#F1F8FC] text-[#1090D0]"
                    }`}
                  >
                    {pkg.tag}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-[#100E2E]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#4A5568] leading-relaxed">
                    {pkg.summary}
                  </p>
                  <ul className="mt-4 space-y-2 border-t border-[#F1F5F9] pt-4">
                    {pkg.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs text-[#334155]"
                      >
                        <Check
                          className="w-4 h-4 text-[#1090D0] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={pkg.href}
                  className={`mt-6 w-full justify-center ${
                    idx === 0 ? "w3-seo-btn-primary" : "w3-seo-btn-secondary"
                  } text-sm py-2.5`}
                >
                  {pkg.cta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          {/* API Package Highlights if returned */}
          {Array.isArray(pricingPackages) && pricingPackages.length > 0 && (
            <div className="mt-8 grid md:grid-cols-2 gap-5">
              {pricingPackages.map((pkg: any, idx: number) => (
                <div
                  key={pkg?.id ?? idx}
                  className="rounded-xl bg-white border border-[#DCE6F0] p-5 flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-base font-bold text-[#100E2E]">
                      {pkg?.title || "Custom SEO Engagement"}
                    </h3>
                    {pkg?.description && (
                      <p className="mt-1.5 text-sm text-[#4A5568]">
                        {stripHtml(pkg.description)}
                      </p>
                    )}
                  </div>
                  <div className="mt-4">
                    <a
                      href="#seo-hero-proposal"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EF1649] hover:text-[#DA103F]"
                    >
                      Request Custom Proposal
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 8: INDUSTRIES SERVED & GLOBAL/LOCAL SEO COVERAGE */}
      <section
        id="industries-and-locations"
        className="w3-seo-section bg-white"
        aria-labelledby="seo-industries-heading"
      >
        <div className="w3-seo-container">
          {/* Industries */}
          {industryCards.length > 0 && (
            <div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div className="max-w-2xl">
                  <span className="w3-seo-eyebrow">
                    <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Cross-Industry Experience
                  </span>
                  <h2
                    id="seo-industries-heading"
                    className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#100E2E]"
                  >
                    {industriesData?.title ||
                      "Serving SEO Expertise in Diverse Industries"}
                  </h2>
                </div>
                {industryCards.length > 12 && (
                  <button
                    type="button"
                    onClick={() => setShowAllIndustries((prev) => !prev)}
                    className="text-sm font-semibold text-[#1090D0] hover:text-[#1B94D1] cursor-pointer self-start md:self-auto"
                  >
                    {showAllIndustries
                      ? "Show Fewer Industries"
                      : `View All ${industryCards.length} Industries`}
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                {visibleIndustries.map((ind: any, idx: number) => (
                  <div
                    key={ind?.id ?? idx}
                    className="rounded-xl border border-[#E2EBF3] bg-[#F8FBFE] px-4 py-3.5 flex items-center gap-3 hover:border-[#1090D0]/50 transition-colors"
                  >
                    {ind?.image ? (
                      <img
                        src={ind.image}
                        alt={ind?.image_alt || ind?.title || "Industry icon"}
                        width={28}
                        height={28}
                        loading="lazy"
                        className="w-7 h-7 object-contain shrink-0"
                      />
                    ) : (
                      <span className="w-7 h-7 rounded-lg bg-[#1090D0]/10 text-[#1090D0] flex items-center justify-center shrink-0">
                        <Building2 className="w-4 h-4" aria-hidden="true" />
                      </span>
                    )}
                    <span className="text-sm font-semibold text-[#100E2E] leading-snug">
                      {ind?.title}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Global & Regional SEO Locations (Tabbed) */}
          {validLocations.length > 0 && activeCountry && (
            <div className="mt-14 pt-12 border-t border-[#E2EBF3]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="w3-seo-eyebrow">
                    <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Regional &amp; Global Reach
                  </span>
                  <h3 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#100E2E]">
                    Best SEO Company – Find Out Tops the List
                  </h3>
                </div>
              </div>

              {/* Country Filter Tabs */}
              <div
                className="flex flex-wrap gap-2 mb-6"
                role="tablist"
                aria-label="SEO Service Regions"
              >
                {validLocations.map((country: any, idx: number) => {
                  const isActive = idx === activeCountryIdx;
                  return (
                    <button
                      key={country?.id ?? idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCountryIdx(idx)}
                      className={`px-4 py-2 rounded-full text-sm font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#1090D0] text-white border-[#1090D0]"
                          : "bg-white text-[#100E2E] border-[#DCE6F0] hover:border-[#1090D0]"
                      }`}
                    >
                      {country.name}
                    </button>
                  );
                })}
              </div>

              <div
                className="rounded-2xl bg-[#F1F8FC] border border-[#DCE6F0] p-6"
                role="tabpanel"
              >
                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/${activeCountry.slug.replace(/-/g, "/")}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#100E2E] text-white px-4 py-2.5 text-sm font-semibold hover:bg-[#1E1B4B] transition-colors"
                  >
                    <MapPin className="w-4 h-4 text-[#32BBFF]" aria-hidden="true" />
                    {activeCountry.name} SEO Services
                  </Link>

                  {Array.isArray(activeCountry.cities) &&
                    activeCountry.cities.map((city: any) => (
                      <Link
                        key={city.id}
                        href={buildCityHref(city.slug)}
                        className="inline-flex items-center rounded-lg bg-white border border-[#DCE6F0] px-3.5 py-2 text-sm font-medium text-[#1090D0] hover:border-[#EF1649] hover:text-[#EF1649] transition-colors"
                      >
                        {city.name}
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
