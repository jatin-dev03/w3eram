import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { htmlContent } from "@/util/html";
import { stripHtml } from "@/components/v2/v2Data";

interface ServiceOverviewAndCapabilitiesV2Props {
  aboutservice?: any;
  serviceTypes?: any[];
  serviceCard3?: any[];
  tableData?: any[];
}

function resolveCardHref(card: any): string | null {
  const raw = card?.slug || card?.link_url || card?.url;
  if (!raw || typeof raw !== "string") return null;
  if (raw.startsWith("http")) return raw;
  const cleaned = raw.replace(/^\/+|\/+$/g, "");
  return cleaned ? `/${cleaned}/` : null;
}

export default function ServiceOverviewAndCapabilitiesV2({
  aboutservice,
  serviceTypes = [],
  serviceCard3 = [],
  tableData = [],
}: ServiceOverviewAndCapabilitiesV2Props) {
  const hasAbout = Boolean(aboutservice?.title || aboutservice?.description);
  const validServiceTypes = (serviceTypes || []).filter(
    (st) => st && (st.title || st.description || (Array.isArray(st.card) && st.card.length > 0))
  );
  const validCard3 = (serviceCard3 || []).filter(
    (c) => c && (c.title || c.description || (Array.isArray(c.card) && c.card.length > 0))
  );

  return (
    <>
      {/* Editorial Service Introduction (aboutservice) */}
      {hasAbout && (
        <section className="bg-white py-14 sm:py-16 border-b border-slate-100">
          <div className="w3-svc-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className={aboutservice?.image ? "lg:col-span-7" : "lg:col-span-12"}>
                {aboutservice?.title && (
                  <h2 className="text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight leading-[1.18] text-balance max-w-4xl">
                    {aboutservice.title}
                  </h2>
                )}
                {aboutservice?.description && (
                  <div
                    className={`w3-svc-prose ${aboutservice?.image ? "" : "w3-svc-prose-wide"} mt-4`}
                    dangerouslySetInnerHTML={htmlContent(aboutservice.description)}
                  />
                )}
                {aboutservice?.link_text && aboutservice?.link_url && (
                  <div className="mt-6">
                    <Link
                      href={
                        aboutservice.link_url.startsWith("http")
                          ? aboutservice.link_url
                          : `/${aboutservice.link_url.replace(/^\/+/, "")}`
                      }
                      className="inline-flex items-center gap-2 text-sm font-semibold text-[#1090D0] hover:underline"
                    >
                      <span>{aboutservice.link_text}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </div>

              {aboutservice?.image && (
                <div className="lg:col-span-5">
                  <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-slate-200 bg-[#F8FAFC] shadow-[0_10px_30px_rgba(16,14,46,0.05)]">
                    <Image
                      src={aboutservice.image}
                      alt={aboutservice.image_alt || aboutservice.title || "W3Era Service Overview"}
                      fill
                      sizes="(max-width: 1024px) 100vw, 520px"
                      className="object-contain p-4"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Service Capabilities, Sub-Services & Methodology Blocks */}
      {validServiceTypes.map((block: any, blockIdx: number) => {
        const cards = Array.isArray(block.card) ? block.card : [];
        const isMethodology =
          block.servicetype_formate === "formate2" ||
          /process|methodology|approach|how we/i.test(block.title || "");
        const bgClass = blockIdx % 2 === 0 ? "bg-[#F1F8FC]/65" : "bg-white";

        return (
          <section key={block.id || blockIdx} className={`${bgClass} py-14 sm:py-16 border-b border-slate-100`}>
            <div className="w3-svc-container">
              <div className="max-w-4xl mb-10">
                {block.title && (
                  <h2 className="text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight leading-[1.18] text-balance">
                    {block.title}
                  </h2>
                )}
                {block.description && (
                  <div
                    className="w3-svc-prose w3-svc-prose-wide mt-3"
                    dangerouslySetInnerHTML={htmlContent(block.description)}
                  />
                )}
              </div>

              {cards.length > 0 && (
                <div
                  className={`grid grid-cols-1 sm:grid-cols-2 ${
                    cards.length === 4 || cards.length >= 7 ? "lg:grid-cols-4" : "lg:grid-cols-3"
                  } gap-5`}
                >
                  {cards.map((card: any, idx: number) => {
                    const href = resolveCardHref(card);
                    const stepNum = String(idx + 1).padStart(2, "0");
                    const cardDesc = stripHtml(card.description);

                    return (
                      <article
                        key={card.id || idx}
                        className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between shadow-[0_6px_22px_rgba(16,14,46,0.03)] hover:border-[#1090D0]/50 transition-colors"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-3 mb-4">
                            {isMethodology ? (
                              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#F1F8FC] text-[#1090D0] text-sm font-extrabold w3-svc-tabular">
                                {stepNum}
                              </span>
                            ) : card.image ? (
                              <div className="relative w-11 h-11 rounded-xl bg-[#F1F8FC] p-2 border border-[#1090D0]/15 shrink-0">
                                <Image
                                  src={card.image}
                                  alt={card.image_alt || card.title || "Service icon"}
                                  fill
                                  sizes="44px"
                                  className="object-contain p-1.5"
                                />
                              </div>
                            ) : (
                              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#FEF1F4] text-[#DA103F] shrink-0">
                                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                              </span>
                            )}
                          </div>

                          {card.title && (
                            <h3 className="text-lg font-bold text-[#333333] leading-snug">
                              {card.title}
                            </h3>
                          )}

                          {cardDesc && (
                            <p className="mt-2.5 text-sm text-[#535353] leading-relaxed">
                              {cardDesc}
                            </p>
                          )}
                        </div>

                        {href && (
                          <div className="mt-5 pt-4 border-t border-slate-100">
                            {href.startsWith("http") ? (
                              <a
                                href={href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1090D0] hover:underline"
                              >
                                <span>{card.link_text || "Learn More"}</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                              </a>
                            ) : (
                              <Link
                                href={href}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1090D0] hover:underline"
                              >
                                <span>{card.link_text || "Learn More"}</span>
                                <ArrowRight className="w-4 h-4" aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        )}
                      </article>
                    );
                  })}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Additional Highlight / Value Blocks (service_card3) */}
      {validCard3.map((group: any, gIdx: number) => {
        const items = Array.isArray(group.card) ? group.card : [];
        return (
          <section key={group.id || gIdx} className="bg-white py-14 sm:py-16 border-b border-slate-100">
            <div className="w3-svc-container">
              <div className="max-w-3xl mb-8">
                {group.title && (
                  <h2 className="text-[26px] sm:text-[34px] font-bold text-[#333333] tracking-tight leading-[1.18]">
                    {group.title}
                  </h2>
                )}
                {group.description && (
                  <div
                    className="w3-svc-prose mt-3"
                    dangerouslySetInnerHTML={htmlContent(group.description)}
                  />
                )}
              </div>

              {items.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((item: any, idx: number) => (
                    <div
                      key={item.id || idx}
                      className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-[#1090D0] shrink-0 mt-0.5" aria-hidden="true" />
                        <div>
                          {item.title && (
                            <h3 className="text-base font-bold text-[#333333]">{item.title}</h3>
                          )}
                          {item.description && (
                            <p className="mt-1.5 text-sm text-[#535353] leading-relaxed">
                              {stripHtml(item.description)}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        );
      })}

      {/* Responsive Comparison / Deliverables Table */}
      {Array.isArray(tableData) && tableData.length > 0 && (
        <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-100">
          <div className="w3-svc-container">
            {tableData.map((tbl: any, tIdx: number) => (
              <div key={tbl.id || tIdx} className="mb-8 last:mb-0">
                {tbl.title && (
                  <h2 className="text-[24px] sm:text-[30px] font-bold text-[#333333] mb-4">
                    {tbl.title}
                  </h2>
                )}
                {tbl.description && (
                  <div
                    className="w3-svc-table-wrap rounded-xl border border-slate-200 bg-white p-4 sm:p-6 w3-svc-prose max-w-none"
                    dangerouslySetInnerHTML={htmlContent(tbl.description)}
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
