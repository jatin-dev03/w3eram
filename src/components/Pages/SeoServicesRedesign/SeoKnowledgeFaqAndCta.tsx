"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  HelpCircle,
  Sparkles,
  Tag,
} from "lucide-react";
import { stripHtml } from "@/components/v2/v2Data";

interface SeoKnowledgeFaqAndCtaProps {
  contentSection1?: any;
  contentSection2?: any;
  quicklinks?: any;
  tags?: any[];
  faqData?: any;
  blogPosts?: any[];
}

export default function SeoKnowledgeFaqAndCta({
  contentSection1,
  contentSection2,
  quicklinks,
  tags = [],
  faqData,
  blogPosts = [],
}: SeoKnowledgeFaqAndCtaProps) {
  const faqCards = Array.isArray(faqData?.card) ? faqData.card : [];
  const quickLinkCategories = Array.isArray(quicklinks?.link_category)
    ? quicklinks.link_category
    : [];
  const validBlogs = Array.isArray(blogPosts) ? blogPosts.slice(0, 3) : [];
  const validTags = Array.isArray(tags) ? tags : [];

  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [showAllResources, setShowAllResources] = useState(false);

  const featuredBlog = validBlogs[0];
  const secondaryBlogs = validBlogs.slice(1, 3);

  return (
    <>
      {/* SECTION 9: SEO KNOWLEDGE GUIDE, QUICKLINKS & TAGS */}
      {(contentSection1?.description ||
        contentSection2?.description ||
        quickLinkCategories.length > 0 ||
        validTags.length > 0) && (
        <section
          id="seo-guide"
          className="w3-seo-section w3-seo-section-tint"
          aria-labelledby="seo-guide-heading"
        >
          <div className="w3-seo-container">
            <div className="mb-8 max-w-3xl">
              <span className="w3-seo-eyebrow">
                <BookOpen className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>SEO Strategy Guide</span>
              </span>
              <h2
                id="seo-guide-heading"
                className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#100E2E] leading-[1.2]"
              >
                How W3Era Builds Sustainable Search Authority
              </h2>
            </div>

            <div className="space-y-6">
              {contentSection1?.description && (
                <div
                  className="rounded-2xl bg-white border border-[#E2EBF3] p-6 sm:p-8 lg:p-10 text-[#334155] leading-relaxed space-y-4 [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:leading-[1.3] [&_h2]:font-bold [&_h2]:text-[#100E2E] [&_h2]:mt-5 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:leading-[1.35] [&_h3]:font-bold [&_h3]:text-[#100E2E] [&_h3]:mt-4 [&_h3]:mb-2 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-[#1090D0] [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: contentSection1.description }}
                />
              )}

              {contentSection2?.description && (
                <div
                  className="rounded-2xl bg-white border border-[#E2EBF3] p-6 sm:p-8 lg:p-10 text-[#334155] leading-relaxed space-y-4 [&_h2]:text-xl [&_h2]:sm:text-2xl [&_h2]:leading-[1.3] [&_h2]:font-bold [&_h2]:text-[#100E2E] [&_h2]:mt-4 [&_h2]:mb-3 [&_h3]:text-lg [&_h3]:leading-[1.35] [&_h3]:font-bold [&_h3]:text-[#100E2E] [&_ul]:list-disc [&_ul]:pl-5 [&_a]:text-[#1090D0] [&_a]:underline"
                  dangerouslySetInnerHTML={{ __html: contentSection2.description }}
                />
              )}

              {/* Collapsible QuickLinks & Related SEO Topics */}
              {(quickLinkCategories.length > 0 || validTags.length > 0) && (
                <div className="rounded-2xl bg-white border border-[#DCE6F0] p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#100E2E]">
                      <Tag className="w-4 h-4 text-[#1090D0] shrink-0" aria-hidden="true" />
                      <span>
                        {quicklinks?.title || "Related SEO Resources & Topics"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowAllResources((prev) => !prev)}
                      aria-expanded={showAllResources}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1090D0] hover:text-[#1B94D1] cursor-pointer"
                    >
                      {showAllResources ? "Collapse Links" : "Explore All Topics"}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          showAllResources ? "rotate-180" : ""
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  {showAllResources && (
                    <div className="mt-5 pt-5 border-t border-[#E2EBF3] space-y-5">
                      {quickLinkCategories.length > 0 && (
                        <div className="space-y-4">
                          {quickLinkCategories.map((cat: any, idx: number) => (
                            <div key={cat?.id ?? idx}>
                              {cat?.category_name && (
                                <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2">
                                  {cat.category_name}
                                </h3>
                              )}
                              <div className="flex flex-wrap gap-2">
                                {Array.isArray(cat?.links) &&
                                  cat.links.map((lnk: any, lIdx: number) => (
                                    <Link
                                      key={lnk?.id ?? lIdx}
                                      href={lnk?.link || "#"}
                                      className="text-xs font-medium text-[#1090D0] bg-[#F1F8FC] hover:bg-[#1090D0] hover:text-white px-2.5 py-1.5 rounded-md transition-colors"
                                    >
                                      {lnk?.title || lnk?.link_text}
                                    </Link>
                                  ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )}

                      {validTags.length > 0 && (
                        <div>
                          <h3 className="text-xs font-bold uppercase tracking-wider text-[#64748B] mb-2.5">
                            Popular SEO Specialties
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {validTags.map((tag: any, idx: number) => (
                              <span
                                key={tag?.id ?? idx}
                                className="text-xs text-[#4A5568] bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-1 rounded-full"
                              >
                                {tag?.title || tag?.name}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* SECTION 10: FAQ ACCORDION & SEO INSIGHTS BLOG (1+2) */}
      <section
        id="seo-faq"
        className="w3-seo-section bg-white"
        aria-labelledby="seo-faq-heading"
      >
        <div className="w3-seo-container">
          {faqCards.length > 0 && (
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-10">
                <span className="w3-seo-eyebrow">
                  <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
                  Common Questions
                </span>
                <h2
                  id="seo-faq-heading"
                  className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-[#100E2E]"
                >
                  {faqData?.title || "FAQ about our SEO Services"}
                </h2>
              </div>

              <div className="rounded-2xl bg-[#F1F8FC] border border-[#DCE6F0] p-4 sm:p-6 space-y-3">
                {faqCards.map((item: any, idx: number) => {
                  const isOpen = openFaqIdx === idx;
                  const panelId = `seo-faq-panel-${idx}`;
                  return (
                    <div
                      key={item?.id ?? idx}
                      className="rounded-xl bg-white border border-[#E2EBF3] overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <span className="text-sm sm:text-base font-bold text-[#100E2E]">
                          {item?.title}
                        </span>
                        <ChevronDown
                          className={`w-5 h-5 text-[#1090D0] shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <div
                          id={panelId}
                          className="px-5 pb-5 text-sm text-[#4A5568] leading-relaxed border-t border-[#F1F5F9] pt-3"
                        >
                          {stripHtml(item?.description || "")}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Latest SEO Blog Insights (1 Featured + 2 Secondary) */}
          {validBlogs.length > 0 && featuredBlog && (
            <div className="mt-16 pt-12 border-t border-[#E2EBF3]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="w3-seo-eyebrow">
                    <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                    Latest SEO Insights
                  </span>
                  <h2 className="mt-2.5 text-2xl sm:text-3xl font-bold text-[#100E2E]">
                    Actionable SEO Guides From Our Team
                  </h2>
                </div>
                <Link
                  href="/blog/"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1090D0] hover:text-[#1B94D1]"
                >
                  Read All Articles
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="grid lg:grid-cols-12 gap-6">
                <Link
                  href={`/blog/${featuredBlog.slug_url}/`}
                  className="lg:col-span-7 w3-seo-card overflow-hidden group flex flex-col"
                >
                  {featuredBlog.image && (
                    <div className="aspect-[16/9] w-full overflow-hidden bg-[#F1F8FC]">
                      <img
                        src={featuredBlog.image}
                        alt={featuredBlog.image_alt || featuredBlog.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <span className="text-xs font-semibold text-[#1090D0] uppercase tracking-wider">
                        Featured Guide
                      </span>
                      <h3 className="mt-2 text-xl font-bold text-[#100E2E] group-hover:text-[#1090D0] transition-colors">
                        {featuredBlog.title}
                      </h3>
                      {featuredBlog.description && (
                        <p className="mt-2.5 text-sm text-[#4A5568] line-clamp-3">
                          {stripHtml(featuredBlog.description)}
                        </p>
                      )}
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#EF1649]">
                      Read Article
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>

                <div className="lg:col-span-5 flex flex-col gap-5">
                  {secondaryBlogs.map((post: any, idx: number) => (
                    <Link
                      key={post?.id ?? idx}
                      href={`/blog/${post.slug_url}/`}
                      className="w3-seo-card p-5 flex flex-col sm:flex-row gap-4 group items-start"
                    >
                      {post.image && (
                        <img
                          src={post.image}
                          alt={post.image_alt || post.title}
                          loading="lazy"
                          className="w-full sm:w-28 h-24 rounded-lg object-cover shrink-0 bg-[#F1F8FC]"
                        />
                      )}
                      <div className="flex-1">
                        <h3 className="text-base font-bold text-[#100E2E] group-hover:text-[#1090D0] transition-colors line-clamp-2">
                          {post.title}
                        </h3>
                        {post.description && (
                          <p className="mt-1.5 text-xs text-[#4A5568] line-clamp-2">
                            {stripHtml(post.description)}
                          </p>
                        )}
                        <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#EF1649]">
                          Read More
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* SECTION 11: FOCUSED CLOSING SEO AUDIT / PROPOSAL CTA */}
      <section
        id="seo-closing-cta"
        className="py-14 bg-[#100E2E] text-white"
        aria-labelledby="seo-closing-cta-heading"
      >
        <div className="w3-seo-container">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#32BBFF]">
                <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
                Ready to Scale Organic Revenue?
              </span>
              <h2
                id="seo-closing-cta-heading"
                className="mt-3 text-2xl sm:text-4xl font-bold tracking-tight"
              >
                Get Your Custom SEO Roadmap &amp; Technical Audit
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed">
                Speak directly with our senior SEO strategists. Receive a prioritized keyword, technical, and competitor gap plan tailored to your business goals.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <a
                href="#seo-hero-proposal"
                className="w3-seo-btn-primary text-sm sm:text-base"
              >
                Request Free SEO Proposal
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <Link
                href="/contact-us/"
                className="inline-flex items-center justify-center rounded-lg border border-white/25 bg-white/5 px-5 py-3 text-sm sm:text-base font-semibold text-white hover:bg-white/10 transition-colors"
              >
                Contact Our Team
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
