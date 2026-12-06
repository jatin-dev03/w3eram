"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { ArrowRight, ChevronLeft, ChevronRight, Play, Quote, Star } from "lucide-react";

const ClientVideoPlayer = dynamic(
  () => import("@/components/CommonComponent/clientSays/ClientVideoPlayer"),
  { ssr: false }
);

interface VideoStory {
  id: number;
  client_name?: string;
  position?: string;
  brand_name?: string;
  description: string;
  thumbnail?: string;
  thumbnail_alt?: string | null;
  video?: string;
  card1_title?: string;
  card1_content?: string;
  card2_title?: string;
  card2_content?: string;
}

interface TestimonialsV2Props {
  videoStories?: VideoStory[];
  variant?: "editorial" | "carousel";
}

function getYtThumb(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  try {
    const u = new URL(rawUrl);
    let id = "";
    if (u.hostname.includes("youtu.be")) id = u.pathname.replace(/^\//, "");
    else if (u.pathname.includes("/shorts/")) id = u.pathname.split("/shorts/")[1] || "";
    else if (u.searchParams.get("v")) id = u.searchParams.get("v") || "";
    else if (u.pathname.includes("/embed/")) id = u.pathname.split("/embed/")[1] || "";
    return id ? `https://i.ytimg.com/vi/${encodeURIComponent(id)}/hqdefault.jpg` : null;
  } catch {
    return null;
  }
}

export default function TestimonialsV2({
  videoStories,
  variant = "editorial",
}: TestimonialsV2Props) {
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  if (variant === "carousel") {
    const items = Array.isArray(videoStories) ? videoStories : [];
    if (items.length === 0) return null;

    const scrollByCard = (dir: -1 | 1) => {
      const el = trackRef.current;
      if (!el) return;
      const step = Math.max(300, Math.round(el.clientWidth * 0.72));
      el.scrollBy({ left: dir * step, behavior: "smooth" });
    };

    return (
      <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-100">
        <div className="w3-v2-container">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#333333] tracking-tight leading-[1.16]">
              Clients Recommend Us
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#535353] leading-relaxed">
              Our digital marketing &amp; SEO services have made a difference. Still unsure? Check
              out our video testimonials from{" "}
              <Link
                href="/testimonials/"
                className="underline text-[#333333] hover:text-[#1090D0] font-medium transition-colors"
              >
                1000+ satisfied clients
              </Link>{" "}
              to see how we&apos;ve helped them grow their online business.
            </p>
          </div>

          <div className="relative">
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => scrollByCard(-1)}
                  aria-label="Previous client testimonial"
                  className="hidden sm:flex items-center justify-center w-10 h-10 bg-[#1090D0] hover:bg-[#045E8B] text-white shadow-md transition-colors absolute left-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer rounded-sm"
                >
                  <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollByCard(1)}
                  aria-label="Next client testimonial"
                  className="hidden sm:flex items-center justify-center w-10 h-10 bg-[#1090D0] hover:bg-[#045E8B] text-white shadow-md transition-colors absolute right-0 top-1/2 -translate-y-1/2 z-10 cursor-pointer rounded-sm"
                >
                  <ChevronRight className="w-5 h-5" aria-hidden="true" />
                </button>
              </>
            )}

            <div
              ref={trackRef}
              className="flex gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory px-1 sm:px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {items.map((story, idx) => {
                const displayName =
                  story.client_name?.trim() ||
                  (story.brand_name && story.brand_name !== "Brand name" ? story.brand_name : "") ||
                  "Verified Client";
                const displayRole =
                  story.position?.trim() ||
                  (story.card1_title
                    ? `${story.card1_title} ${story.card1_content || ""}`.trim()
                    : "W3Era Client");
                const thumbSrc =
                  story.thumbnail || getYtThumb(story.video) || "/images/slient-says-card.png";

                return (
                  <article
                    key={story.id || idx}
                    className="snap-start shrink-0 w-[84%] sm:w-[48%] lg:w-[32%] aspect-[16/10] relative rounded-lg overflow-hidden bg-[#100E2E] shadow-[0_10px_28px_rgba(16,14,46,0.08)] group"
                  >
                    {activeVideoIndex === idx && story.video ? (
                      <div className="w-full h-full relative bg-black">
                        <ClientVideoPlayer
                          video={story.video}
                          onClose={() => setActiveVideoIndex(null)}
                        />
                      </div>
                    ) : (
                      <>
                        <img
                          src={thumbSrc}
                          alt={story.thumbnail_alt || `${displayName} video testimonial`}
                          loading="eager"
                          decoding="async"
                          onError={(e) => {
                            const yt = getYtThumb(story.video);
                            if (yt && e.currentTarget.src !== yt) {
                              e.currentTarget.src = yt;
                            }
                          }}
                          className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />

                        <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                          <div className="min-w-0 text-left">
                            <p className="text-white font-bold text-sm sm:text-base leading-tight truncate">
                              {displayName}
                            </p>
                            <p className="text-white/90 text-xs sm:text-sm leading-snug truncate mt-0.5">
                              {displayRole}
                            </p>
                          </div>

                          {story.video && (
                            <button
                              type="button"
                              onClick={() => setActiveVideoIndex(idx)}
                              aria-label={`Play video testimonial from ${displayName}`}
                              className="w-11 h-11 rounded-full bg-white text-[#1090D0] hover:text-[#045E8B] flex items-center justify-center shadow-lg shrink-0 transition-transform duration-200 group-hover:scale-105 cursor-pointer"
                            >
                              <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                            </button>
                          )}
                        </div>
                      </>
                    )}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-slate-100">
      <div className="w3-v2-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#333333] tracking-tight leading-[1.16]">
              Trusted by Businesses.{" "}
              <span className="text-[#1090D0]">Recommended for Results.</span>
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#535353]">
              Verified client recommendations and documented video outcomes from partners worldwide.
            </p>
          </div>
          <Link
            href="/testimonials/"
            className="inline-flex items-center gap-2 self-start lg:self-auto text-sm font-semibold text-[#045E8B] hover:underline shrink-0"
          >
            <span>Read All Client Reviews</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Varied Editorial Recommendation Layout: 1 Featured + 2 Supporting */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Large Featured Recommendation */}
          <blockquote className="lg:col-span-7 rounded-2xl border border-[#1090D0]/20 bg-[#F1F8FC]/70 p-7 sm:p-9 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 rating">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="px-3 py-1 rounded-full bg-white text-xs font-semibold text-[#045E8B]">
                  Verified Clutch Client Review
                </span>
              </div>

              <Quote className="w-8 h-8 text-[#1090D0]/40 mt-5" aria-hidden="true" />
              <p className="mt-3 text-xl sm:text-2xl font-bold text-[#100E2E] leading-snug">
                &ldquo;Their professionalism and overall knowledge within the industry stands out.
                W3Era completely transformed our online visibility—the results were fast and
                sustainable.&rdquo;
              </p>
            </div>

            <footer className="mt-7 pt-5 border-t border-[#1090D0]/15 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-base font-bold text-[#333333]">
                  Owner, Linked Digital Services, LLC
                </p>
                <p className="text-sm text-[#535353]">
                  Also rated 4.3 / 5 average from 187 reviews on Google
                </p>
              </div>
              <Image
                src="/images/client-review-cluch.webp"
                alt="W3Era Verified Clutch Reviews"
                width={150}
                height={70}
                loading="eager"
                className="h-12 w-auto object-contain"
              />
            </footer>
          </blockquote>

          {/* Two Supporting Verified Reviews */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <blockquote className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-[0_6px_22px_rgba(16,14,46,0.03)]">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#535353]">Clutch Review</span>
                </div>
                <p className="mt-4 text-base font-medium text-[#333333] leading-relaxed">
                  &ldquo;I was impressed with their knowledge and willingness to go above and
                  beyond.&rdquo;
                </p>
              </div>
              <footer className="mt-4 pt-3 border-t border-slate-100 text-sm font-semibold text-[#535353]">
                Marketing Director, Springboard Communications &amp; Marketing
              </footer>
            </blockquote>

            <blockquote className="flex-1 rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-[0_6px_22px_rgba(16,14,46,0.03)]">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-500" aria-label="5 out of 5 rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold text-[#535353]">Client Recommendation</span>
                </div>
                <p className="mt-4 text-base font-medium text-[#333333] leading-relaxed">
                  &ldquo;They put the customers at the heart of everything they do.&rdquo;
                </p>
              </div>
              <footer className="mt-4 pt-3 border-t border-slate-100 text-sm font-semibold text-[#535353]">
                Company Director, WLS LTD
              </footer>
            </blockquote>
          </div>
        </div>

        {/* Verified Client Video Stories (from live API clients_say) */}
        {videoStories && videoStories.length > 0 && (
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {videoStories.slice(0, 3).map((story, idx) => (
              <article
                key={story.id || idx}
                className="group rounded-2xl border border-slate-200 bg-white overflow-hidden flex flex-col shadow-[0_6px_24px_rgba(16,14,46,0.04)] hover:border-[#1090D0]/45 hover:shadow-[0_14px_34px_rgba(16,14,46,0.08)] transition-all"
              >
                {activeVideoIndex === idx && story.video ? (
                  <div className="aspect-[16/10] w-full relative bg-black">
                    <ClientVideoPlayer
                      video={story.video}
                      onClose={() => setActiveVideoIndex(null)}
                    />
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full bg-[#100E2E] overflow-hidden">
                    <img
                      src={story.thumbnail || getYtThumb(story.video) || "/images/slient-says-card.png"}
                      alt={story.thumbnail_alt || `W3Era client video story ${idx + 1}`}
                      loading="eager"
                      decoding="async"
                      onError={(e) => {
                        const yt = getYtThumb(story.video);
                        if (yt && e.currentTarget.src !== yt) {
                          e.currentTarget.src = yt;
                        }
                      }}
                      className="w-full h-full object-cover object-center scale-[1.06] group-hover:scale-[1.1] transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#100E2E]/85 via-[#100E2E]/20 to-transparent pointer-events-none" />

                    <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-white font-bold text-sm leading-tight truncate">
                          {story.card1_title && story.card1_content
                            ? `${story.card1_title} ${story.card1_content}`
                            : `Verified Client Story #${idx + 1}`}
                        </p>
                        <p className="text-white/85 text-xs truncate mt-0.5">
                          Watch Client Video Testimonial
                        </p>
                      </div>

                      {story.video && (
                        <button
                          type="button"
                          onClick={() => setActiveVideoIndex(idx)}
                          aria-label={`Play client video testimonial ${idx + 1}`}
                          className="w-11 h-11 rounded-full bg-[#DA103F] hover:bg-[#b80d34] text-white flex items-center justify-center shadow-lg shrink-0 transition-transform duration-200 group-hover:scale-105 cursor-pointer"
                        >
                          <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <div className="p-5 sm:p-6 flex flex-col justify-between grow">
                  <p className="text-sm text-[#333333] leading-relaxed">
                    &ldquo;{story.description}&rdquo;
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-2 divide-x divide-slate-200 text-center">
                    <div className="pr-3">
                      <p className="text-xl font-extrabold text-[#045E8B] w3-v2-tabular">
                        {story.card1_title}
                      </p>
                      <p className="text-xs font-medium text-[#535353] mt-0.5">{story.card1_content}</p>
                    </div>
                    <div className="pl-3">
                      <p className="text-xl font-extrabold text-[#DA103F] w3-v2-tabular">
                        {story.card2_title}
                      </p>
                      <p className="text-xs font-medium text-[#535353] mt-0.5">{story.card2_content}</p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
