import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Packages1 from "@/components/CommonComponent/Packages/index";
import LocalizedPackages from "@/components/serviceComponent/LocalizedPackages";
import type { PricingCurrency } from "@/lib/service-package-request";
import { htmlContent } from "@/util/html";
import { stripHtml } from "@/components/v2/v2Data";

interface ServicePricingV2Props {
  pricingPackages?: any[];
  legacyPackagesData?: any;
  isPackagePage?: boolean;
  currency?: string;
}

export default function ServicePricingV2({
  pricingPackages = [],
  legacyPackagesData,
  isPackagePage = false,
  currency,
}: ServicePricingV2Props) {
  const hasStructuredPricing = Array.isArray(pricingPackages) && pricingPackages.length > 0;
  const hasOurPackage =
    Array.isArray(legacyPackagesData?.our_package) &&
    legacyPackagesData.our_package.length > 0;
  const hasPackageCategory =
    Array.isArray(legacyPackagesData?.packagecategory) &&
    legacyPackagesData.packagecategory.length > 0;
  const hasLegacyPackages = hasOurPackage || hasPackageCategory;

  if (!hasStructuredPricing && !hasLegacyPackages) return null;

  return (
    <section id="service-pricing" className="bg-white py-14 sm:py-16 border-b border-slate-100">
      <div className="w3-svc-container">
        {hasStructuredPricing && (
          <div>
            <div className="max-w-2xl mb-10">
              <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#F1F8FC] text-[#045E8B] text-xs font-semibold uppercase tracking-wide">
                Transparent Plans
              </span>
              <h2 className="mt-3 text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight leading-[1.18]">
                Packages Built for{" "}
                <span className="text-[#1090D0]">Measurable Growth</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {pricingPackages.map((pkg: any, idx: number) => {
                const isFeatured = idx === 1 || pkg.is_popular;
                const features = Array.isArray(pkg.features)
                  ? pkg.features
                  : typeof pkg.description === "string"
                  ? []
                  : [];

                return (
                  <article
                    key={pkg.id || idx}
                    className={`rounded-2xl border p-6 sm:p-7 flex flex-col justify-between ${
                      isFeatured
                        ? "border-[#1090D0] bg-[#F1F8FC]/60 shadow-[0_12px_32px_rgba(16,144,208,0.1)]"
                        : "border-slate-200 bg-white shadow-[0_6px_22px_rgba(16,14,46,0.03)]"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-[#333333]">
                          {pkg.title || pkg.name}
                        </h3>
                        {isFeatured && (
                          <span className="px-2.5 py-0.5 rounded-full bg-[#1090D0] text-white text-[11px] font-bold uppercase">
                            Recommended
                          </span>
                        )}
                      </div>

                      {pkg.price && (
                        <p className="mt-4 text-3xl font-extrabold text-[#333333] w3-svc-tabular">
                          {pkg.price}
                          {pkg.period && (
                            <span className="text-sm font-medium text-[#7E8287] ml-1">
                              {pkg.period}
                            </span>
                          )}
                        </p>
                      )}

                      {pkg.description && !features.length && (
                        <div
                          className="w3-svc-prose mt-4 text-sm"
                          dangerouslySetInnerHTML={htmlContent(pkg.description)}
                        />
                      )}

                      {features.length > 0 && (
                        <ul className="mt-5 space-y-2.5 text-sm text-[#535353]">
                          {features.map((feat: any, fIdx: number) => (
                            <li key={fIdx} className="flex items-start gap-2">
                              <CheckCircle2
                                className="w-4 h-4 text-[#1090D0] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                              <span>{typeof feat === "string" ? feat : stripHtml(feat?.title)}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 pt-5 border-t border-slate-200/80">
                      <Link
                        href="/get-a-free-quote/"
                        className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg font-semibold text-sm transition-colors ${
                          isFeatured
                            ? "bg-[#DA103F] hover:bg-[#b80d34] text-white"
                            : "bg-white border border-slate-300 hover:border-[#1090D0] text-[#333333] hover:text-[#1090D0]"
                        }`}
                      >
                        <span>Get Started</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {hasPackageCategory && (
          <div className="w3-svc-table-wrap mt-4">
            <LocalizedPackages
              props={legacyPackagesData.packagecategory}
              headtitle={legacyPackagesData.package_title}
              desc={legacyPackagesData.package_description}
              currency={currency as PricingCurrency | undefined}
            />
          </div>
        )}

        {hasOurPackage && !(isPackagePage && (hasStructuredPricing || hasPackageCategory)) && (
          <div className="w3-svc-table-wrap mt-6">
            <Packages1 props={legacyPackagesData.our_package} currency={currency} />
          </div>
        )}

        {hasOurPackage && isPackagePage && (hasStructuredPricing || hasPackageCategory) && (
          <div className="mt-10 pt-8 border-t border-slate-200/80">
            <p className="text-xs font-bold uppercase tracking-wider text-[#045E8B] mb-4">
              Explore Related Service Packages
            </p>
            <div className="w3-svc-table-wrap">
              <Packages1 props={legacyPackagesData.our_package} currency={currency} />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
