"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Play,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import { stripHtml } from "@/components/v2/v2Data";

interface SeoMethodologyAndProofProps {
  methodologyData?: any;
  whyW3eraData?: any;
  caseStudiesData?: any;
  clientsSayData?: any;
  videoContentData?: any;
}

function extractHeadlineAndSummary(rawHtml?: string): {
  headline: string;
  summary: string;
} {
  if (!rawHtml) {
    return { headline: "Verified SEO Case Study", summary: "" };
  }
  const headingMatch = rawHtml.match(/<h[1-6][^>]*>([\s\S]*?)<\/h[1-6]>/i);
  const headline = headingMatch
    ? stripHtml(headingMatch[1])
    : stripHtml(rawHtml).slice(0, 90);
  const bodyWithoutHeading = headingMatch
    ? rawHtml.replace(headingMatch[0], "")
    : rawHtml;
  const summary = stripHtml(bodyWithoutHeading).slice(0, 280);
  return { headline, summary };
}

function extractMetricBadge(headline: string): string {
  const pctMatch = headline.match(/(\d+(?:\.\d+)?%\s*(?:Growth|Increase|Boost|Traffic|ROI)?)/i);
  if (pctMatch) return pctMatch[1].trim();
  const numMatch = headline.match(/(\d+\+?\s*(?:Keywords|Pages|Leads|Traffic))/i);
  if (numMatch) return numMatch[1].trim();
  return "Verified Growth";
}

export default function SeoMethodologyAndProof({
  methodologyData,
  whyW3eraData,
  caseStudiesData,
  clientsSayData,
  videoContentData,
}: SeoMethodologyAndProofProps) {
  const steps = Array.isArray(methodologyData?.card) ? methodologyData.card : [];
  const whyCards = Array.isArray(whyW3eraData?.card) ? whyW3eraData.card : [];
  const caseCards = useMemo(
    () => (Array.isArray(caseStudiesData?.card) ? caseStudiesData.card : []),
    [caseStudiesData]
  );
  const clientVideos = Array.isArray(clientsSayData?.cards)
    ? clientsSayData.cards
    : [];

  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);
  const [activeVideoTitle, setActiveVideoTitle] = useState<string>("");

  const parsedCases = useMemo(() => {
    return caseCards.map((item: any, idx: number) => {
      const { headline, summary } = extractHeadlineAndSummary(item?.content);
      return {
        id: item?.id ?? idx,
        headline,
        summary,
        badge: extractMetricBadge(headline),
        rawContent: item?.content || "",
      };
    });
  }, [caseCards]);

  const activeCase = parsedCases[activeCaseIdx] || parsedCases[0];

  return (
    <>
      {/* SECTION 5: GROWTH-DRIVEN METHODOLOGY & WHY W3ERA */}
      <section
        id="methodology"
        className="w3-seo-section w3-seo-section-tint"
        aria-labelledby="seo-methodology-heading"
      >
        <div className="w3-seo-container">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="w3-seo-eyebrow">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              Proven Execution Framework
            </span>
            <h2
              id="seo-methodology-heading"
              className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#100E2E]"
            >
              {methodologyData?.title ||
                "Our GROWTH-Driven SEO Approach for Sustainable Success"}
            </h2>
            {methodologyData?.description && (
              <p className="mt-3 text-base text-[#4A5568] leading-relaxed">
                {stripHtml(methodologyData.description)}
              </p>
            )}
          </div>

          {steps.length > 0 && (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {steps.map((step: any, idx: number) => {
                const title = step?.title || `Step ${idx + 1}`;
                const desc = stripHtml(step?.description || "");
                return (
                  <div key={step?.id ?? idx} className="w3-seo-card p-6 flex flex-col">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#1090D0]/10 text-[#1090D0] font-bold text-sm">
                        0{idx + 1}
                      </span>
                      {step?.image && (
                        <img
                          src={step.image}
                          alt={step?.image_alt || title}
                          width={36}
                          height={36}
                          loading="lazy"
                          className="w-9 h-9 object-contain"
                        />
                      )}
                    </div>
                    <h3 className="text-lg font-bold text-[#100E2E] leading-snug">
                      {title}
                    </h3>
                    {desc && (
                      <p className="mt-2.5 text-sm text-[#4A5568] leading-relaxed">
                        {desc}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Why Businesses Choose W3era */}
          {whyCards.length > 0 && (
            <div className="mt-14 pt-12 border-t border-[#DCE6F0]">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#EF1649]">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    Why W3Era
                  </span>
                  <h3 className="mt-2 text-2xl sm:text-3xl font-bold text-[#100E2E]">
                    {whyW3eraData?.title || "Why Businesses Choose W3era for SEO Success"}
                  </h3>
                </div>
                <Link
                  href="/about-us/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1090D0] hover:text-[#1B94D1]"
                >
                  About W3Era
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {whyCards.map((item: any, idx: number) => (
                  <div
                    key={item?.id ?? idx}
                    className="rounded-xl bg-white border border-[#E2EBF3] p-5 flex items-start gap-3.5"
                  >
                    <CheckCircle2
                      className="w-5 h-5 text-[#1090D0] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <h4 className="text-base font-bold text-[#100E2E]">
                        {item?.title}
                      </h4>
                      {item?.description && (
                        <p className="mt-1.5 text-sm text-[#4A5568] leading-relaxed">
                          {stripHtml(item.description)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: CASE STUDIES & VERIFIED CLIENT VIDEO TESTIMONIALS */}
      <section
        id="case-studies"
        className="w3-seo-section bg-white"
        aria-labelledby="seo-proof-heading"
      >
        <div className="w3-seo-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="max-w-2xl">
              <span className="w3-seo-eyebrow">
                <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
                Verified Client Outcomes
              </span>
              <h2
                id="seo-proof-heading"
                className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#100E2E]"
              >
                {caseStudiesData?.title || "Real SEO Growth Across Industries"}
              </h2>
              {caseStudiesData?.description && (
                <p className="mt-2.5 text-base text-[#4A5568]">
                  {stripHtml(caseStudiesData.description)}
                </p>
              )}
            </div>
            <Link
              href="/case-studies/"
              className="w3-seo-btn-secondary shrink-0"
            >
              View All Case Studies
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Interactive Case Study Switcher */}
          {parsedCases.length > 0 && activeCase && (
            <div className="grid lg:grid-cols-12 gap-6 items-stretch">
              <div
                className="lg:col-span-5 flex flex-col gap-2.5"
                role="tablist"
                aria-label="SEO Case Studies"
              >
                {parsedCases.map((c: any, idx: number) => {
                  const isActive = idx === activeCaseIdx;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCaseIdx(idx)}
                      className={`text-left rounded-xl border p-4 transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#F1F8FC] border-[#1090D0] shadow-sm"
                          : "bg-white border-[#E2EBF3] hover:border-[#1090D0]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isActive
                              ? "bg-[#1090D0] text-white"
                              : "bg-[#FEF1F4] text-[#EF1649]"
                          }`}
                        >
                          {c.badge}
                        </span>
                        <span className="text-xs text-[#64748B]">
                          0{idx + 1}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#100E2E] line-clamp-2">
                        {c.headline}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div
                className="lg:col-span-7 rounded-2xl border border-[#E2EBF3] bg-[#F8FBFE] p-6 sm:p-8 flex flex-col justify-between"
                role="tabpanel"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FEF1F4] px-3 py-1 text-xs font-bold text-[#EF1649]">
                    {activeCase.badge}
                  </span>
                  <h3 className="mt-4 text-2xl font-bold text-[#100E2E] leading-snug">
                    {activeCase.headline}
                  </h3>
                  <div
                    className="mt-4 text-sm sm:text-base text-[#4A5568] leading-relaxed space-y-2 [&_ul]:list-disc [&_ul]:pl-5 [&_li]:my-1 [&_h1]:hidden [&_h2]:hidden [&_h3]:hidden"
                    dangerouslySetInnerHTML={{ __html: activeCase.rawContent }}
                  />
                </div>

                <div className="mt-6 pt-5 border-t border-[#DCE6F0] flex flex-wrap items-center justify-between gap-4">
                  <Link
                    href="/case-studies/"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1090D0] hover:text-[#1B94D1]"
                  >
                    Explore Full Case Study Results
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <a
                    href="#seo-hero-proposal"
                    className="w3-seo-btn-primary text-sm py-2.5 px-4"
                  >
                    Get Similar Results
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Client Video Testimonials */}
          {clientVideos.length > 0 && (
            <div className="mt-14 pt-12 border-t border-[#E2EBF3]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-[#100E2E]">
                    {clientsSayData?.title || "What Our Clients Say"}
                  </h3>
                  {clientsSayData?.description && (
                    <p className="mt-1.5 text-sm sm:text-base text-[#4A5568] max-w-2xl">
                      {stripHtml(clientsSayData.description)}
                    </p>
                  )}
                </div>
                {videoContentData?.video && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveVideoUrl(videoContentData.video);
                      setActiveVideoTitle(
                        videoContentData?.title || "W3Era SEO Overview"
                      );
                    }}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#EF1649] hover:text-[#DA103F] cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" aria-hidden="true" />
                    Watch Agency Overview
                  </button>
                )}
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {clientVideos.map((card: any, idx: number) => (
                  <div
                    key={card?.id ?? idx}
                    className="w3-seo-card overflow-hidden flex flex-col"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (card?.video) {
                          setActiveVideoUrl(card.video);
                          setActiveVideoTitle(
                            card?.card1_title || "Client Video Testimonial"
                          );
                        }
                      }}
                      className="relative aspect-video w-full bg-[#100E2E] group cursor-pointer overflow-hidden"
                      aria-label={`Play testimonial from ${card?.card1_title || "W3Era client"}`}
                    >
                      {card?.thumbnail ? (
                        <img
                          src={card.thumbnail}
                          alt={card?.card1_title || "Client testimonial thumbnail"}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-white/70 text-sm">
                          Client Video
                        </div>
                      )}
                      <span className="absolute inset-0 bg-[#100E2E]/30 flex items-center justify-center group-hover:bg-[#100E2E]/20 transition-colors">
                        <span className="w-12 h-12 rounded-full bg-[#EF1649] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                        </span>
                      </span>
                    </button>

                    <div className="p-5 flex-1 flex flex-col justify-between">
                      {card?.description && (
                        <p className="text-sm text-[#4A5568] leading-relaxed line-clamp-3">
                          &ldquo;{stripHtml(card.description)}&rdquo;
                        </p>
                      )}
                      <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-bold text-[#100E2E]">
                            {card?.card1_title || "Verified Client"}
                          </div>
                          {card?.card1_content && (
                            <div className="text-[#64748B]">{card.card1_content}</div>
                          )}
                        </div>
                        {card?.card2_title && (
                          <span className="rounded-full bg-[#F1F8FC] text-[#1090D0] font-semibold px-2.5 py-1">
                            {card.card2_title}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Video Modal */}
      {activeVideoUrl && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideoTitle}
          onClick={() => setActiveVideoUrl(null)}
        >
          <div
            className="relative w-full max-w-3xl rounded-2xl bg-[#100E2E] overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-white">
              <span className="text-sm font-semibold">{activeVideoTitle}</span>
              <button
                type="button"
                onClick={() => setActiveVideoUrl(null)}
                className="p-1 rounded-lg hover:bg-white/10 text-white cursor-pointer"
                aria-label="Close video"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-video bg-black">
              <video
                src={activeVideoUrl}
                controls
                autoPlay
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
