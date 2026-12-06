"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, ChevronDown } from "lucide-react";
import { stripHtml } from "./v2Data";

interface BlogItem {
  title: string;
  slug_link: string;
  blog_date: string;
  image?: string;
  image_alt?: string;
  summary?: string;
  category?: {
    name?: string;
    category_slug?: string;
  };
}

interface FaqItem {
  id: number;
  title: string;
  description: string;
}

interface BlogsAndFaqV2Props {
  blogs?: BlogItem[];
  faqs?: FaqItem[];
}

const FALLBACK_FAQS: FaqItem[] = [
  {
    id: 101,
    title: "What is Search Engine Marketing (SEM), and how can it help my business?",
    description:
      "Search Engine Marketing (SEM) combines organic SEO and paid advertising strategies such as Google Ads to increase visibility in search results, attract qualified traffic, generate leads, and improve ROI.",
  },
  {
    id: 102,
    title: "How is W3Era different from other SEM companies?",
    description:
      "W3Era combines 15+ years of hands-on search marketing experience with our proprietary WRanker platform to deliver transparent, data-driven campaigns tailored to each client's business goals.",
  },
  {
    id: 103,
    title: "Can I track my SEO and campaign performance in WRanker?",
    description:
      "Yes. Clients gain transparent reporting access powered by WRanker—tracking technical site health, keyword positions, GSC + GA4 performance, backlinks, and AI search visibility.",
  },
];

function buildBlogHref(item: BlogItem): string {
  const catSlug = item.category?.category_slug || "seo";
  const slug = (item.slug_link || "").replace(/^\/+|\/+$/g, "");
  return slug ? `/blog/${catSlug}/${slug}/` : "/blog/";
}

export default function BlogsAndFaqV2({ blogs, faqs }: BlogsAndFaqV2Props) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const items = (blogs || []).slice(0, 3);
  const featured = items[0];
  const secondary = items.slice(1, 3);
  const faqList = faqs && faqs.length > 0 ? faqs : FALLBACK_FAQS;

  return (
    <>
      {/* SECTION 18: Editorial Blogs & Resources */}
      {items.length > 0 && (
        <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
          <div className="w3-v2-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#333333] tracking-tight leading-[1.18]">
                  Insights &amp; Guides From the{" "}
                  <span className="text-[#1090D0]">W3Era Editorial Desk</span>
                </h2>
                <p className="mt-2.5 text-base text-[#535353]">
                  Practical strategies on SEO, Local Search, AI visibility, and paid acquisition.
                </p>
              </div>
              <Link
                href="/blog/"
                className="inline-flex items-center gap-2 self-start sm:self-auto px-4 py-2.5 rounded-lg border border-slate-300 hover:border-[#1090D0] text-sm font-semibold text-[#333333] hover:text-[#1090D0] transition-colors shrink-0"
              >
                <span>Browse All Articles</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Publication-Style 1 + 2 Editorial Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {featured && (
                <article className="lg:col-span-7 rounded-2xl border border-slate-200 bg-white overflow-hidden shadow-[0_10px_30px_rgba(16,14,46,0.04)] flex flex-col">
                  <Link href={buildBlogHref(featured)} className="relative h-64 sm:h-80 w-full block bg-slate-100">
                    <Image
                      src={featured.image || "/images/home-video-poster.webp"}
                      alt={featured.image_alt || featured.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 1024px) 100vw, 720px"
                      className="object-cover"
                    />
                  </Link>
                  <div className="p-6 sm:p-8 flex flex-col justify-between grow">
                    <div>
                      <div className="flex items-center gap-3 text-xs font-semibold">
                        <span className="px-2.5 py-1 rounded-md bg-[#F1F8FC] text-[#045E8B]">
                          {featured.category?.name || "SEO"}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-[#535353]">
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <time dateTime={featured.blog_date}>{featured.blog_date}</time>
                        </span>
                      </div>
                      <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#333333] leading-snug">
                        <Link href={buildBlogHref(featured)} className="hover:text-[#1090D0] transition-colors">
                          {featured.title}
                        </Link>
                      </h3>
                      {featured.summary && (
                        <p className="mt-2.5 text-sm sm:text-base text-[#535353] line-clamp-2">
                          {stripHtml(featured.summary)}
                        </p>
                      )}
                    </div>
                    <div className="mt-5 pt-4 border-t border-slate-100">
                      <Link
                        href={buildBlogHref(featured)}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#DA103F] hover:underline"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </article>
              )}

              <div className="lg:col-span-5 flex flex-col gap-6">
                {secondary.map((article) => (
                  <article
                    key={article.slug_link}
                    className="flex-1 rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col sm:flex-row shadow-[0_6px_22px_rgba(16,14,46,0.03)]"
                  >
                    <Link
                      href={buildBlogHref(article)}
                      className="relative h-44 sm:h-auto sm:w-44 shrink-0 bg-slate-100 block"
                    >
                      <Image
                        src={article.image || "/images/home-video-poster.webp"}
                        alt={article.image_alt || article.title}
                        fill
                        loading="eager"
                        sizes="(max-width: 640px) 100vw, 176px"
                        className="object-cover"
                      />
                    </Link>
                    <div className="p-5 flex flex-col justify-between grow">
                      <div>
                        <div className="flex items-center gap-2.5 text-xs font-semibold">
                          <span className="px-2 py-0.5 rounded bg-[#FEF1F4] text-[#DA103F]">
                            {article.category?.name || "SEO"}
                          </span>
                          <time dateTime={article.blog_date} className="text-[#535353]">
                            {article.blog_date}
                          </time>
                        </div>
                        <h3 className="mt-2 text-base font-bold text-[#333333] leading-snug line-clamp-3">
                          <Link href={buildBlogHref(article)} className="hover:text-[#1090D0] transition-colors">
                            {article.title}
                          </Link>
                        </h3>
                      </div>
                      <Link
                        href={buildBlogHref(article)}
                        className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#1090D0] hover:underline"
                      >
                        <span>Read More</span>
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 19: Accessible FAQ Section on Subtle Light-Blue Surface */}
      <section className="bg-[#F1F8FC] py-16 sm:py-20 border-b border-[#D6EAF6]">
        <div className="w3-v2-container">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <h2 className="text-[28px] sm:text-[36px] lg:text-[40px] font-bold text-[#333333] tracking-tight leading-[1.18]">
                Frequently Asked <span className="text-[#EF1649]">Questions</span>
              </h2>
              <p className="mt-3 text-base text-[#535353]">
                Clear answers about our SEO, Google Ads, WRanker reporting, and flexible packages.
              </p>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 divide-y divide-slate-200 overflow-hidden">
              {faqList.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.id || idx}
                    className={`px-5 sm:px-8 py-4 sm:py-5 transition-colors ${
                      isOpen ? "bg-[#F1F8FC]/45" : "bg-white"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 text-left py-1 cursor-pointer group"
                      >
                        <span
                          className={`text-base sm:text-lg font-semibold transition-colors ${
                            isOpen
                              ? "text-[#1090D0]"
                              : "text-[#333333] group-hover:text-[#1090D0]"
                          }`}
                        >
                          {stripHtml(faq.title)}
                        </span>
                        <span
                          className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                            isOpen
                              ? "bg-[#1090D0] text-white"
                              : "bg-[#F1F8FC] text-[#1090D0]"
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </button>
                    </h3>
                    {isOpen && (
                      <div className="mt-3 pr-10 text-sm sm:text-base text-[#535353] leading-relaxed max-w-[72ch]">
                        {stripHtml(faq.description)}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
