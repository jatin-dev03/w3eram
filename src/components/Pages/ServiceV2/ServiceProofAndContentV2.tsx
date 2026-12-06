"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronDown, MapPin, Star } from "lucide-react";
import { htmlContent } from "@/util/html";
import { stripHtml } from "@/components/v2/v2Data";
import LearnMoreSidebar from "@/components/Pages/ServiceComponents/LearnMoreSidebar";
import ClosingCtaV2 from "@/components/v2/ClosingCtaV2";

interface ServiceProofAndContentV2Props {
  caseStudiesData?: any;
  cluth?: any;
  contentSections?: Array<{ key: string; title?: string; description?: string; image?: string }>;
  headings?: any[];
  tags?: any[];
  quicklinks?: any;
  faqData?: any;
  locationData?: any;
  locations?: any[];
  slug?: string;
}

function normalizeCaseStudyHref(slug: string | undefined): string {
  if (!slug) return "/case-studies/";
  const cleaned = slug.replace(/^\/+|\/+$/g, "");
  if (cleaned === "blog/case-studies/chatto-2") return "/case-studies/chatto/";
  if (cleaned.startsWith("blog/case-studies/")) {
    return `/case-studies/${cleaned.slice("blog/case-studies/".length)}/`;
  }
  if (cleaned.startsWith("case-studies/")) return `/${cleaned}/`;
  return `/case-studies/${cleaned}/`;
}

export default function ServiceProofAndContentV2({
  caseStudiesData,
  cluth,
  contentSections = [],
  headings = [],
  tags = [],
  quicklinks,
  faqData,
  locationData,
  locations = [],
  slug = "",
}: ServiceProofAndContentV2Props) {
  const caseCards = Array.isArray(caseStudiesData?.card) ? caseStudiesData.card.slice(0, 3) : [];
  const validContentSections = contentSections.filter((s) => s?.description || s?.title);
  const faqCards = Array.isArray(faqData?.cards)
    ? faqData.cards
    : Array.isArray(faqData?.card)
    ? faqData.card
    : Array.isArray(faqData)
    ? faqData
    : [];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const linkCategories = Array.isArray(quicklinks?.link_category)
    ? quicklinks.link_category
    : [];

  const clutchRating = cluth?.clutch?.[0]?.rating || "4.9";
  const clutchReviews = cluth?.clutch?.[0]?.review_count || "1,029+";

  return (
    <>
      {/* Verified Case Studies + Clutch Proof */}
      {(caseCards.length > 0 || cluth) && (
        <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-100">
          <div className="w3-svc-container">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-white border border-slate-200 text-[#045E8B] text-xs font-semibold uppercase tracking-wide">
                  Proven Client Impact
                </span>
                <h2 className="mt-3 text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight leading-[1.18]">
                  {caseStudiesData?.title || (
                    <>
                      Verified Results Across{" "}
                      <span className="text-[#EF1649]">Real Client Campaigns</span>
                    </>
                  )}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-sm font-semibold text-[#333333]">
                  <Star className="w-4 h-4 text-[#EF1649] fill-[#EF1649]" aria-hidden="true" />
                  <span className="w3-svc-tabular">{clutchRating}/5</span>
                  <span className="text-[#7E8287] font-normal">({clutchReviews} Reviews)</span>
                </div>
                <Link
                  href="/case-studies/"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-300 bg-white hover:border-[#1090D0] text-sm font-semibold text-[#333333] hover:text-[#1090D0] transition-colors"
                >
                  <span>View All Case Studies</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {caseCards.length > 0 && (() => {
              const usesLongHtmlContent = caseCards.some((c: any) => !c.description && Boolean(c.content));
              return (
                <div
                  className={
                    usesLongHtmlContent
                      ? "grid grid-cols-1 gap-6"
                      : "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                  }
                >
                  {caseCards.map((item: any, idx: number) => (
                    <article
                      key={item.id || idx}
                      className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_8px_24px_rgba(16,14,46,0.04)] flex flex-col justify-between"
                    >
                      <div className={usesLongHtmlContent && item.image ? "grid grid-cols-1 lg:grid-cols-12" : ""}>
                        {item.image && (
                          <div
                            className={
                              usesLongHtmlContent
                                ? "relative w-full aspect-[16/10] lg:aspect-auto lg:min-h-[240px] lg:col-span-4 bg-[#F8FAFC] border-b lg:border-b-0 lg:border-r border-slate-100 overflow-hidden"
                                : "relative w-full aspect-[16/10] bg-[#F8FAFC] border-b border-slate-100 overflow-hidden"
                            }
                          >
                            <Image
                              src={item.image}
                              alt={item.image_alt || item.title || "W3Era Case Study"}
                              fill
                              sizes="(max-width: 768px) 100vw, 420px"
                              className="object-cover object-top"
                            />
                          </div>
                        )}
                        <div className={`p-6 sm:p-7 ${usesLongHtmlContent && item.image ? "lg:col-span-8" : ""}`}>
                          {item.title && (
                            <h3 className="text-lg sm:text-xl font-bold text-[#333333] leading-snug">
                              {item.title}
                            </h3>
                          )}
                          {item.description ? (
                            <p className="mt-2.5 text-sm text-[#535353] line-clamp-3 leading-relaxed">
                              {stripHtml(item.description)}
                            </p>
                          ) : item.content ? (
                            <div
                              className="w3-svc-prose w3-svc-prose-full text-sm sm:text-[15px] [&>h3]:mt-0 [&>h3]:text-xl [&>h3]:font-bold [&>h3]:text-[#333333] [&>h3]:mb-3 [&>p]:mb-2.5 [&>ul]:mb-3 [&>ul]:grid [&>ul]:grid-cols-1 [&>ul]:md:grid-cols-2 [&>ul]:gap-x-8 [&>ul]:gap-y-1.5"
                              dangerouslySetInnerHTML={htmlContent(item.content)}
                            />
                          ) : null}
                        </div>
                      </div>

                      <div className="px-6 py-4 border-t border-slate-100 bg-[#F8FAFC]/50 flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#045E8B]">
                          Verified Outcome
                        </span>
                        <Link
                          href={normalizeCaseStudyHref(item.slug)}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DA103F] hover:underline"
                        >
                          <span>Read Case Study</span>
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              );
            })()}
          </div>
        </section>
      )}

      {/* Location Coverage & City Offices (for seo/company & location pages) */}
      {(locationData?.pagetype === "country" ||
        locationData?.pagetype === "city" ||
        (Array.isArray(locations) && locations.length > 0)) && (
        <section className="bg-white py-14 sm:py-16 border-b border-slate-100">
          <div className="w3-svc-container">
            <div className="rounded-2xl border border-[#1090D0]/20 bg-[#F1F8FC]/60 p-6 sm:p-8">
              <div className="flex items-center gap-2 text-sm font-bold text-[#045E8B] mb-4">
                <MapPin className="w-4 h-4 text-[#1090D0]" aria-hidden="true" />
                <span>
                  {slug.includes("services")
                    ? "Locations We Serve"
                    : "SEO Company Presence Across Key Markets"}
                </span>
              </div>

              {locationData?.pagetype === "country" && Array.isArray(locationData.cities) && (
                <div className="flex flex-wrap gap-2.5">
                  {locationData.cities.map((city: any) => (
                    <Link
                      key={city.id}
                      href={`/${slug.includes("services") ? "seo/services" : "seo/company"}/${city.slug.replace(
                        `seo-${slug.includes("services") ? "services" : "company"}-`,
                        ""
                      )}/`}
                      className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#1090D0] text-sm font-semibold text-[#333333] hover:text-[#1090D0] transition-colors"
                    >
                      {city.name}
                    </Link>
                  ))}
                </div>
              )}

              {locationData?.pagetype === "city" &&
                Array.isArray(locationData.other_cities_in_same_country) && (
                  <div className="flex flex-wrap gap-2.5">
                    {locationData.other_cities_in_same_country.map((city: any) => (
                      <Link
                        key={city.id}
                        href={`/${slug.includes("services") ? "seo/services" : "seo/company"}/${city.slug.replace(
                          `seo-${slug.includes("services") ? "services" : "company"}-`,
                          ""
                        )}/`}
                        className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#1090D0] text-sm font-semibold text-[#333333] hover:text-[#1090D0] transition-colors"
                      >
                        {city.name}
                      </Link>
                    ))}
                  </div>
                )}

              {Array.isArray(locations) && locations.length > 0 && (
                <div className="flex flex-wrap gap-2.5">
                  {locations.map((country: any) => (
                    <React.Fragment key={country.id}>
                      <Link
                        href={`/${country.slug.replace(/-/g, "/")}/`}
                        className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#1090D0] text-sm font-semibold text-[#333333] hover:text-[#1090D0] transition-colors"
                      >
                        {country.name}
                      </Link>
                      {country.cities?.map((city: any) => {
                        let path = `/${city.slug.replace(/-/g, "/")}`;
                        if (path.startsWith("/seo/services/")) {
                          const parts = path.split("/");
                          path =
                            parts.length > 4
                              ? `/${parts[1]}/${parts[2]}/${parts.slice(3).join("-")}/`
                              : `${path}/`;
                        } else {
                          path = `${path}/`;
                        }
                        return (
                          <Link
                            key={city.id}
                            href={path}
                            className="px-4 py-2 rounded-lg bg-white border border-slate-200 hover:border-[#1090D0] text-sm font-medium text-[#535353] hover:text-[#1090D0] transition-colors"
                          >
                            {city.name}
                          </Link>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Editorial Deep-Dive Content Sections with Compact Top Jump Bar */}
      {validContentSections.length > 0 && (
        <section className="bg-white py-14 sm:py-16 border-b border-slate-100">
          <div className="w3-svc-container space-y-8">
            {headings.length > 0 && (
              <nav
                aria-label="On This Page"
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5"
              >
                <p className="text-xs font-bold uppercase tracking-wider text-[#045E8B] mb-3">
                  On This Page
                </p>
                <div className="flex flex-wrap gap-2">
                  {headings.slice(0, 10).map((h: any, hIdx: number) => (
                    <a
                      key={h.id || hIdx}
                      href={`#${h.id}`}
                      className="inline-flex items-center px-3 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#1090D0] text-xs sm:text-sm font-medium text-[#333333] hover:text-[#1090D0] transition-colors"
                    >
                      {h.text}
                    </a>
                  ))}
                </div>
              </nav>
            )}

            <div className="space-y-8">
              {validContentSections.map((sec, idx) => (
                <div
                  key={sec.key || idx}
                  className="rounded-2xl border border-slate-200/90 bg-[#F8FAFC]/40 p-6 sm:p-8 lg:p-10"
                >
                  {sec.title && (
                    <h2 className="text-[24px] sm:text-[30px] font-bold text-[#333333] tracking-tight leading-[1.2] mb-4 max-w-4xl">
                      {sec.title}
                    </h2>
                  )}
                  {sec.description && (
                    <div
                      className="w3-svc-prose w3-svc-prose-wide"
                      dangerouslySetInnerHTML={htmlContent(sec.description)}
                    />
                  )}
                </div>
              ))}
            </div>

            {tags.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
                <LearnMoreSidebar tags={tags} />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Related Services / Quick Links */}
      {linkCategories.length > 0 && (
        <section className="bg-[#F8FAFC] py-12 border-b border-slate-100">
          <div className="w3-svc-container">
            <h2 className="text-xl sm:text-2xl font-bold text-[#333333] mb-6">
              {quicklinks?.title || "Explore Related Services & Resources"}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {linkCategories.map((cat: any, cIdx: number) => {
                const catTitle = cat.title || cat.category;
                const catLinks = Array.isArray(cat.links)
                  ? cat.links
                  : Array.isArray(cat.card)
                  ? cat.card
                  : [];
                if (catLinks.length === 0) return null;
                return (
                  <div
                    key={cat.id || cIdx}
                    className="rounded-xl border border-slate-200 bg-white p-5"
                  >
                    {catTitle && (
                      <h3 className="text-base font-bold text-[#333333] mb-3">{catTitle}</h3>
                    )}
                    <ul className="space-y-2">
                      {catLinks.slice(0, 8).map((lnk: any, lIdx: number) => {
                        const rawUrl = lnk.link_url || lnk.link || lnk.slug || "";
                        const href = rawUrl.startsWith("http")
                          ? rawUrl
                          : `/${rawUrl.replace(/^\/+|\/+$/g, "")}/`;
                        return (
                          <li key={lnk.id || lIdx}>
                            <Link
                              href={href}
                              className="inline-flex items-center gap-1.5 text-sm text-[#535353] hover:text-[#1090D0] transition-colors"
                            >
                              <ArrowRight className="w-3.5 h-3.5 text-[#1090D0] shrink-0" aria-hidden="true" />
                              <span>{lnk.link_text || lnk.title}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Accessible Service FAQ Accordion */}
      {faqCards.length > 0 && (
        <section className="bg-white py-14 sm:py-16 border-b border-slate-100">
          <div className="w3-svc-container">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-10">
                <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F8FC] text-[#045E8B] text-xs font-semibold uppercase tracking-wide">
                  Frequently Asked Questions
                </span>
                <h2 className="mt-3 text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight">
                  {faqData?.title || "Common Questions & Answers"}
                </h2>
              </div>

              <div className="space-y-3">
                {faqCards.map((faq: any, idx: number) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.id || idx}
                      className="rounded-xl border border-slate-200 bg-white overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-[#333333] hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <span className="text-base">{faq.title || faq.question}</span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#1090D0] shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 pt-1 border-t border-slate-100">
                          <div
                            className="w3-svc-prose text-sm sm:text-base"
                            dangerouslySetInnerHTML={htmlContent(faq.description || faq.answer || "")}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* V2 Closing Conversion CTA */}
      <ClosingCtaV2 />
    </>
  );
}
