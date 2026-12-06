"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { W3ERA_CLIENT_LOGOS } from "./v2Data";

interface ClientTrustV2Props {
  apiClients?: Array<{ image: string; image_alt?: string }>;
  layout?: "grid" | "marquee";
  showHeader?: boolean;
}

export default function ClientTrustV2({
  apiClients,
  layout = "marquee",
  showHeader = true,
}: ClientTrustV2Props) {
  const logos =
    apiClients && apiClients.length >= 6
      ? apiClients.map((c) => ({ src: c.image, alt: c.image_alt || "W3Era Client" }))
      : W3ERA_CLIENT_LOGOS;

  return (
    <section
      aria-label="Trusted enterprise clients"
      className={`bg-[#F8FAFC]/80 border-y border-slate-100 ${
        showHeader ? "py-10 sm:py-12" : "py-4 sm:py-5"
      }`}
    >
      <div className="w3-v2-container">
        {showHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#333333] tracking-tight">
                Trusted by Leading Brands for{" "}
                <span className="text-[#1090D0]">Organic &amp; Paid Growth</span>
              </h2>
              <p className="text-sm text-[#535353] mt-1">
                Businesses worldwide rely on W3Era for transparent, measurable search marketing.
              </p>
            </div>
            <Link
              href="/our-client-list/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#045E8B] hover:underline shrink-0"
            >
              <span>View All Clients</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        )}

        {layout === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {logos.slice(0, 6).map((logo) => (
              <div
                key={logo.alt}
                className="flex items-center justify-center h-16 px-4 rounded-xl bg-white border border-slate-200/80 hover:border-[#1090D0]/40 transition-colors"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={160}
                  height={64}
                  loading="eager"
                  className="max-h-10 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity duration-200"
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="w3-v2-marquee-wrap w-full max-w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
            <div className="w3-v2-marquee-track items-center gap-6 sm:gap-8">
              {[...logos, ...logos].map((logo, idx) => (
                <div
                  key={`${logo.alt}-${idx}`}
                  className="shrink-0 flex items-center justify-center h-16 w-40 sm:w-44 px-5 rounded-xl bg-white border border-slate-200/75"
                >
                  <Image
                    src={logo.src}
                    alt={idx < logos.length ? logo.alt : ""}
                    aria-hidden={idx >= logos.length}
                    width={160}
                    height={64}
                    loading="eager"
                    className="max-h-9 w-auto object-contain grayscale opacity-80 contrast-110 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
