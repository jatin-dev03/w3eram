"use client";

import React, { useState } from "react";
import { Play, Video } from "lucide-react";

interface VideoContentItem {
  title?: string;
  video?: string;
  thumbnail?: string;
  thumbnail_alt?: string | null;
  description?: string;
}

function getYoutubeVideoId(rawUrl?: string): string | null {
  if (!rawUrl) return null;
  try {
    const parsed = new URL(rawUrl);
    let videoId = "";
    if (parsed.hostname.includes("youtu.be")) {
      videoId = parsed.pathname.replace(/^\//, "");
    } else if (parsed.searchParams.get("v")) {
      videoId = parsed.searchParams.get("v") || "";
    } else if (parsed.pathname.includes("/embed/")) {
      videoId = parsed.pathname.split("/embed/")[1] || "";
    }
    return videoId || null;
  } catch {
    return null;
  }
}

export default function ServiceVideoShowcaseV2({
  videocontent,
}: {
  videocontent?: VideoContentItem | null;
}) {
  const [playing, setPlaying] = useState(false);
  const [imgStage, setImgStage] = useState<"primary" | "yt" | "fallback">(
    videocontent?.thumbnail ? "primary" : "yt"
  );

  if (!videocontent || (!videocontent.title && !videocontent.video)) {
    return null;
  }

  const videoId = getYoutubeVideoId(videocontent.video);
  const embedUrl = videoId
    ? `https://www.youtube.com/embed/${encodeURIComponent(videoId)}?autoplay=1&rel=0`
    : null;
  const ytThumb = videoId
    ? `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`
    : null;

  const activeSrc =
    imgStage === "primary" && videocontent.thumbnail
      ? videocontent.thumbnail
      : imgStage !== "fallback" && ytThumb
      ? ytThumb
      : null;

  const cleanDescription = videocontent.description || "";

  return (
    <section className="bg-white py-14 sm:py-16 border-b border-slate-200/80">
      <div className="w3-svc-container grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Video Thumbnail / Lazy Embed */}
        <div className="lg:col-span-6">
          <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#100E2E] shadow-[0_14px_36px_rgba(16,14,46,0.08)]">
            {playing && embedUrl ? (
              <iframe
                src={embedUrl}
                title={videocontent.title || "W3Era Service Overview Video"}
                className="absolute inset-0 h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <>
                {activeSrc ? (
                  <img
                    src={activeSrc}
                    alt={
                      videocontent.thumbnail_alt ||
                      videocontent.title ||
                      "W3Era Service Video"
                    }
                    className="h-full w-full object-cover"
                    loading="eager"
                    decoding="async"
                    onError={() => {
                      if (imgStage === "primary" && ytThumb) {
                        setImgStage("yt");
                      } else {
                        setImgStage("fallback");
                      }
                    }}
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#100E2E] via-[#151337] to-[#045E8B] px-6 text-center text-white">
                    <Video className="w-10 h-10 text-[#32BBFF] mb-3" aria-hidden="true" />
                    <p className="text-sm sm:text-base font-bold max-w-md leading-snug">
                      {videocontent.title || "W3Era Strategy Walkthrough"}
                    </p>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#100E2E]/65 via-[#100E2E]/15 to-transparent" />
                {embedUrl ? (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    className="absolute inset-0 flex items-center justify-center group cursor-pointer"
                    aria-label={`Play video: ${videocontent.title || "Service Overview"}`}
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#DA103F] text-white shadow-lg transition-transform duration-200 group-hover:scale-105">
                      <Play className="w-6 h-6 ml-0.5 fill-current" aria-hidden="true" />
                    </span>
                  </button>
                ) : null}
              </>
            )}
          </div>
        </div>

        {/* Video Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F1F8FC] text-[#045E8B] text-xs font-semibold uppercase tracking-wide">
            <Video className="w-3.5 h-3.5 text-[#1090D0]" aria-hidden="true" />
            <span>Strategy Walkthrough</span>
          </div>
          {videocontent.title && (
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold text-[#333333] tracking-tight leading-snug">
              {videocontent.title}
            </h2>
          )}
          {cleanDescription && (
            <div
              className="mt-3 w3-svc-prose text-sm sm:text-base text-[#535353] leading-relaxed"
              dangerouslySetInnerHTML={{ __html: cleanDescription }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
