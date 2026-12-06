"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { W3ERA_MEETING_URL } from "./v2Data";

interface ClosingCtaV2Props {
  phone?: string;
}

export default function ClosingCtaV2({ phone = "+91-7073197281" }: ClosingCtaV2Props) {
  const router = useRouter();
  const [auditUrl, setAuditUrl] = useState("");
  const [auditError, setAuditError] = useState("");

  const handleQuickAudit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!auditUrl.trim()) {
      setAuditError("Please enter your website URL to run a free SEO check.");
      return;
    }
    setAuditError("");
    router.push("/website-seo-analyzer/");
  };

  return (
    <section className="bg-[#100E2E] text-white py-16 sm:py-20 border-t border-white/10">
      <div className="w3-v2-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-widest text-[#32BBFF]">
              Free Growth Consultation &amp; Website Audit
            </p>
            <h2 className="mt-3 text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-white leading-[1.15] tracking-tight text-balance">
              Ready to Turn Search Opportunities Into Business Growth?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-slate-200 max-w-[60ch] leading-relaxed">
              Run a quick technical check or book a 1-on-1 strategy session with our senior
              SEO and Google Ads team.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm text-slate-200">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#32BBFF]" aria-hidden="true" />
                4.3/5 from 187 Google Reviews
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#32BBFF]" aria-hidden="true" />
                No long-term lock-in contracts
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-white p-6 sm:p-7 text-[#333333] shadow-2xl">
              <p className="text-lg font-bold text-[#333333]">
                Instant Free Website SEO Check
              </p>
              <p className="text-xs sm:text-sm text-[#535353] mt-1">
                Analyze your site in W3Era’s SEO Analyzer or speak directly with a strategist.
              </p>

              <form onSubmit={handleQuickAudit} className="mt-5 space-y-3" noValidate>
                <div>
                  <label htmlFor="v2-closing-audit-url" className="sr-only">
                    Website URL
                  </label>
                  <input
                    id="v2-closing-audit-url"
                    type="url"
                    value={auditUrl}
                    onChange={(e) => {
                      setAuditUrl(e.target.value);
                      if (auditError) setAuditError("");
                    }}
                    placeholder="https://yourwebsite.com"
                    className="w-full h-11 px-3.5 rounded-lg border border-slate-300 text-sm text-[#333333] placeholder:text-[#595E63] focus:border-[#045E8B] transition-colors"
                  />
                  {auditError && (
                    <p className="mt-1 text-xs font-medium text-[#DA103F]">{auditError}</p>
                  )}
                </div>
                <button
                  type="submit"
                  className="w-full h-11 inline-flex items-center justify-center gap-2 rounded-lg bg-[#DA103F] hover:bg-[#b80d34] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Run Free SEO Audit</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between gap-3 text-xs sm:text-sm">
                <a
                  href={W3ERA_MEETING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#045E8B] hover:underline inline-flex items-center gap-1"
                >
                  <span>Book Strategy Call</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`tel:${phone}`}
                  className="font-semibold text-[#333333] hover:text-[#045E8B] w3-v2-tabular"
                >
                  {phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
