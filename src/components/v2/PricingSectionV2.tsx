import React from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { W3ERA_PRICING_PACKAGES } from "./v2Data";

export default function PricingSectionV2() {
  return (
    <section
      id="pricing"
      className="bg-[#F1F8FC] py-16 sm:py-20 border-b border-[#D6EAF6]"
    >
      <div className="w3-v2-container">
        {/* Reference D: Centered Pricing Header */}
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-[28px] sm:text-[36px] lg:text-[42px] font-bold text-[#333333] tracking-tight leading-[1.16]">
            Transparent Packages. Flexible Strategies.{" "}
            <span className="text-[#1090D0]">Real Business Value.</span>
          </h2>
          <p className="mt-3.5 text-base sm:text-lg text-[#535353]">
            Scalable SEO, Google Ads, Local SEO, and Web Development packages structured around
            your market, goals, and growth stage.
          </p>
        </div>

        {/* Reference D: Clean White Pricing Cards on Restrained Light-Blue Surface */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-stretch">
          {W3ERA_PRICING_PACKAGES.map((pkg) => {
            const isCustom = pkg.price === "Request Custom Pricing";
            return (
              <div
                key={pkg.name}
                className={`relative rounded-2xl bg-white p-6 flex flex-col justify-between transition-shadow ${
                  pkg.recommended
                    ? "border-2 border-[#EF1649] shadow-[0_14px_34px_rgba(239,22,73,0.10)]"
                    : "border border-slate-200 shadow-[0_6px_22px_rgba(16,14,46,0.04)] hover:shadow-[0_12px_30px_rgba(16,14,46,0.07)]"
                }`}
              >
                {pkg.badge && (
                  <span className="absolute -top-3 left-6 inline-block px-3 py-0.5 rounded-full bg-[#DA103F] text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
                    {pkg.badge}
                  </span>
                )}

                <div>
                  <h3 className="text-xl font-bold text-[#333333]">{pkg.name}</h3>
                  <p className="mt-3 text-xs font-medium text-[#7E8287] uppercase tracking-wide">
                    {pkg.startingLabel}
                  </p>
                  <div className="mt-1 min-h-[60px] flex items-center">
                    {isCustom ? (
                      <span className="text-2xl font-extrabold text-[#333333] leading-tight">
                        {pkg.price}
                      </span>
                    ) : (
                      <div className="flex items-baseline gap-1">
                        <span className="text-3xl sm:text-4xl font-extrabold text-[#333333] w3-v2-tabular">
                          {pkg.price}
                        </span>
                        <span className="text-sm font-medium text-[#535353]">{pkg.period}</span>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 text-sm text-[#535353] leading-relaxed">{pkg.description}</p>

                  <ul className="mt-5 pt-5 border-t border-slate-100 space-y-2.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#333333]">
                        <Check
                          className={`w-4 h-4 shrink-0 mt-0.5 ${
                            pkg.recommended ? "text-[#EF1649]" : "text-[#1090D0]"
                          }`}
                          aria-hidden="true"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 space-y-2.5">
                  <Link
                    href={pkg.planHref}
                    className={`w-full inline-flex items-center justify-center gap-1.5 h-11 rounded-lg font-semibold text-sm transition-colors ${
                      pkg.recommended
                        ? "bg-[#DA103F] hover:bg-[#b80d34] text-white"
                        : "bg-[#0B6FA4] hover:bg-[#045E8B] text-white"
                    }`}
                  >
                    <span>{pkg.planLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href={pkg.contactHref}
                    className="w-full inline-flex items-center justify-center h-10 rounded-lg border border-slate-200 hover:border-[#1090D0] text-sm font-semibold text-[#333333] hover:text-[#1090D0] transition-colors"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-xs sm:text-sm text-[#535353]">
          All starting prices reflect verified base USD monthly packages. Regional pricing and
          custom enterprise scopes are available on each plan page or via{" "}
          <Link href="/get-a-free-quote/" className="font-semibold text-[#1090D0] hover:underline">
            custom consultation
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
