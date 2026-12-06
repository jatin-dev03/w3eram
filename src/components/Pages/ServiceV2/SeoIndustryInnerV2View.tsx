import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import "./serviceV2.css";
import ServiceHeroV2 from "./ServiceHeroV2";
import ClosingCtaV2 from "@/components/v2/ClosingCtaV2";
import { htmlContent } from "@/util/html";
import { stripHtml } from "@/components/v2/v2Data";

interface SeoIndustryInnerV2ViewProps {
  data: any;
  slug?: string;
}

export default function SeoIndustryInnerV2View({
  data,
  slug = "",
}: SeoIndustryInnerV2ViewProps) {
  const title = data?.banner_title || data?.title || "Industry SEO Services";
  const label = (slug || title).replace(/-/g, " ");

  const breadcrumb = (
    <>
      <Link href="/" className="text-[#1090D0] hover:underline font-medium">
        Home
      </Link>
      <span aria-hidden="true" className="text-slate-400">
        /
      </span>
      <Link href="/seo-by-industry/" className="text-[#1090D0] hover:underline font-medium">
        SEO by Industry
      </Link>
      <span aria-hidden="true" className="text-slate-400">
        /
      </span>
      <span className="capitalize text-[#333333] font-medium">{label}</span>
    </>
  );

  return (
    <div className="w3-svc-root">
      <ServiceHeroV2
        title={title}
        description={data?.banner_description}
        badgeText="Industry-Specific SEO Strategy"
        primaryCtaLabel={data?.link_text || "Get a Free Quote"}
        primaryCtaHref="#service-proposal-form"
        secondaryCtaLabel="All Industries"
        secondaryCtaHref="/seo-by-industry/"
        breadcrumb={breadcrumb}
      />

      {(data?.title || data?.description || data?.image) && (
        <section className="bg-white py-14 sm:py-16 border-b border-slate-100">
          <div className="w3-svc-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className={data?.image ? "lg:col-span-7" : "lg:col-span-10"}>
                {data?.title && (
                  <h2 className="text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight leading-[1.18]">
                    {data.title}
                  </h2>
                )}
                {data?.description ? (
                  <div
                    className="w3-svc-prose mt-4"
                    dangerouslySetInnerHTML={htmlContent(data.description)}
                  />
                ) : (
                  <p className="mt-4 text-base text-[#535353] leading-relaxed max-w-[62ch]">
                    {stripHtml(data?.banner_description)}
                  </p>
                )}

                <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    "High-Intent Industry Keyword Mapping",
                    "Technical & Local Search Optimization",
                    "Conversion-Focused Landing Copy",
                    "Transparent WRanker Performance Tracking",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-sm font-medium text-[#333333]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1090D0] shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <Link
                    href="/get-a-free-quote/"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-sm transition-colors"
                  >
                    <span>Request Custom Industry Strategy</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/seo/pricing/seo-packages/"
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0] font-semibold text-sm transition-colors"
                  >
                    <span>View SEO Packages</span>
                  </Link>
                </div>
              </div>

              {data?.image && (
                <div className="lg:col-span-5">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shadow-[0_10px_30px_rgba(16,14,46,0.05)]">
                    <Image
                      src={data.image}
                      alt={data.image_alt || title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      <ClosingCtaV2 />
    </div>
  );
}
