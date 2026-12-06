import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./serviceV2.css";
import ServiceHeroV2 from "./ServiceHeroV2";
import ServiceProofAndContentV2 from "./ServiceProofAndContentV2";
import { stripHtml } from "@/components/v2/v2Data";

interface SeoByIndustryV2ViewProps {
  data: any;
  quicklinks?: any;
}

const INDUSTRY_FAQS = [
  {
    id: 1,
    question: "What is industry-specific SEO?",
    answer:
      "Industry-specific SEO is a customized search engine optimization strategy designed for a particular business niche. It focuses on industry trends, customer search intent, competitors, and regulations to improve rankings, traffic, and conversions.",
  },
  {
    id: 2,
    question: "Why do businesses need customized SEO strategies?",
    answer:
      "Every industry has different audiences, competition levels, and search behaviors. A tailored approach ensures better keyword targeting, relevant content, and higher conversion rates compared to generic SEO.",
  },
  {
    id: 3,
    question: "Which industries benefit most from SEO?",
    answer:
      "Healthcare, legal, ecommerce, SaaS, real estate, hospitality, finance, and local service businesses all rely heavily on search visibility to attract customers and generate qualified leads.",
  },
  {
    id: 4,
    question: "How long does industry SEO take to show results?",
    answer:
      "Industry SEO typically takes 3 to 6 months to show measurable improvements, depending on competition, website authority, and strategy execution.",
  },
  {
    id: 5,
    question: "Does W3era provide SEO services for niche industries?",
    answer:
      "Yes, W3era creates customized strategies for specialized local services, B2B verticals, and ecommerce niches based on your audience behavior and market trends.",
  },
];

export default function SeoByIndustryV2View({ data, quicklinks }: SeoByIndustryV2ViewProps) {
  const heroGroup = data?.seo_industry?.[0] || {};
  const cards = Array.isArray(heroGroup?.card) ? heroGroup.card : [];

  const breadcrumb = (
    <>
      <Link href="/" className="text-[#1090D0] hover:underline font-medium">
        Home
      </Link>
      <span aria-hidden="true" className="text-slate-400">
        /
      </span>
      <span className="text-[#333333] font-medium">SEO by Industry</span>
    </>
  );

  return (
    <div className="w3-svc-root">
      <ServiceHeroV2
        title={heroGroup?.title || "Industry-Specific SEO Services"}
        description={heroGroup?.description}
        badgeText="50+ Industries Served · Tailored Search Playbooks"
        primaryCtaLabel="Get Industry SEO Proposal"
        primaryCtaHref="#service-proposal-form"
        secondaryCtaLabel="Explore All SEO Services"
        secondaryCtaHref="/seo/services/"
        breadcrumb={breadcrumb}
      />

      {/* Always-Visible Accessible Industry Directory */}
      <section className="bg-white py-14 sm:py-16 border-b border-slate-100">
        <div className="w3-svc-container">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F8FC] text-[#045E8B] text-xs font-semibold uppercase tracking-wide">
              Specialized Verticals
            </span>
            <h2 className="mt-3 text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight leading-[1.18]">
              Explore SEO Strategies by{" "}
              <span className="text-[#1090D0]">Your Industry</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {cards.map((elem: any, idx: number) => {
              const slug = (elem.slug || "").replace(/^\/+|\/+$/g, "");
              const href = slug ? `/seo-by-industry/${slug}/` : "/seo-by-industry/";
              return (
                <article
                  key={elem.id || idx}
                  className="rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_6px_22px_rgba(16,14,46,0.03)] hover:border-[#1090D0]/50 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="relative w-full aspect-[16/10] bg-[#F8FAFC] border-b border-slate-100 overflow-hidden">
                      <Image
                        src={elem.image || "/images/casephoto.png"}
                        alt={elem.image_alt || elem.title || "Industry SEO"}
                        fill
                        sizes="(max-width: 768px) 100vw, 420px"
                        className="object-cover"
                      />
                    </div>
                    <div className="p-5 sm:p-6">
                      <h3 className="text-lg font-bold text-[#333333] leading-snug">
                        {elem.title}
                      </h3>
                      {elem.description && (
                        <p className="mt-2 text-sm text-[#535353] line-clamp-3 leading-relaxed">
                          {stripHtml(elem.description)}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100">
                    <Link
                      href={href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DA103F] hover:underline"
                    >
                      <span>Explore Industry SEO</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <ServiceProofAndContentV2
        quicklinks={quicklinks}
        faqData={{ title: "Industry SEO FAQs", cards: INDUSTRY_FAQS }}
      />
    </div>
  );
}
