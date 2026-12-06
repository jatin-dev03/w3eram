import React from "react";
import Image from "next/image";
import { GoArrowUpRight } from "react-icons/go";
import Link from "next/link";
import ClientsCount from "@/components/CommonComponent/ClientsCount";
import { normalizeUrl, isExternalUrl } from "@/util/url";
import { htmlContent } from "@/util/html";

const Revenue = ({ props, cards }: any) => {
  const ctaUrl =
    normalizeUrl(props?.link_url1, "/get-a-free-quote/") ||
    "/get-a-free-quote/";
  const linkText = props?.link_text1 || "Get A Quote Now";
  const isExt = isExternalUrl(ctaUrl);

  const ctaContent = (
    <>
      <div className="w-[38px] h-[38px] sm:w-[42px] sm:h-[42px] md:w-[45px] md:h-[45px] flex bg-white/10 justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:rotate-45 group-hover:translate-x-1 shrink-0">
        <GoArrowUpRight className="group-hover:text-white text-[20px] sm:text-[24px] md:text-[26px] text-white" />
      </div>
      <span className="transform mr-1 sm:mr-2 transition-transform duration-300 group-hover:translate-x-1">
        <span className="block text-[14px] sm:text-[16px] md:text-[18px] font-normal whitespace-nowrap">
          {linkText}
        </span>
      </span>
    </>
  );

  return (
    <div className="w-full py-10 sm:py-12 md:py-16 text-white relative bg-[#278fce] overflow-hidden">
      {/* Background illustration on right side for wide viewports */}
      <div className="absolute right-0 bottom-0 top-0 w-full sm:w-[50%] md:w-[45%] lg:w-[40%] xl:w-[38%] 2xl:w-[40%] hidden xl:block pointer-events-none z-0">
        <Image
          src="/images/revenue-bg.webp"
          alt="revenue-bg"
          width={1918}
          height={522}
          unoptimized
          className="w-full h-full object-cover object-right"
          priority={false}
          quality={80}
        />
      </div>

      <div className="relative w-full xl:w-[95%] 2xl:w-[80%] text-center lg:text-left text-white mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Heading & description */}
        <div className="w-full md:max-w-[85%] lg:max-w-[70%] xl:max-w-[65%] 2xl:max-w-[56%]">
          <h2 className="mt-2 sm:mt-4 font-bold text-[22px] sm:text-[26px] md:text-[30px] lg:text-[34px] xl:text-[36px] leading-tight">
            {props?.title}
          </h2>
          <div
            className="mt-3 sm:mt-4 text-[14px] sm:text-[16px] lg:text-[17px] xl:text-[18px] text-white/95 leading-relaxed"
            dangerouslySetInnerHTML={htmlContent(props?.description || "")}
          />
        </div>

        {/* Stat Cards */}
        {cards && cards.length > 0 && (
          <div className="w-full mt-8 sm:mt-10 flex flex-wrap justify-center lg:justify-start gap-3.5 sm:gap-4 max-w-full xl:max-w-[66%] 2xl:max-w-[58%]">
            {cards.map((Element: any, index: number) => (
              <div
                className="w-full sm:w-[calc(50%-8px)] lg:w-[calc(33.333%-11px)] min-h-[110px] sm:min-h-[130px] flex bg-white/10 text-white p-3.5 sm:p-4 md:p-5 rounded-xl items-center gap-3 sm:gap-3.5 backdrop-blur-xs transition-transform duration-300 hover:bg-white/15"
                key={index}
              >
                <div className="w-[54px] h-[54px] sm:w-[62px] sm:h-[62px] md:w-[70px] md:h-[70px] shrink-0 bg-white/10 rounded-xl flex justify-center items-center">
                  <Image
                    src={Element.image || `/images/revenue${index + 1}.svg`}
                    alt={
                      Element?.title
                        ? `${Element.title} icon`
                        : `revenue${index + 1}`
                    }
                    height={46}
                    width={46}
                    className="w-[34px] h-[34px] sm:w-[40px] sm:h-[40px] md:w-[46px] md:h-[46px] object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1 leading-tight text-left">
                  <p className="text-[22px] sm:text-[25px] md:text-[28px] lg:text-[32px] font-bold tracking-tight">
                    {Element?.title}
                  </p>
                  <p className="mt-1 sm:mt-1.5 font-medium text-[13px] sm:text-[14px] md:text-[15px] lg:text-[15px] text-white/90 leading-snug">
                    {Element?.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* CTA & Clients Count */}
        <div className="w-full mt-6 sm:mt-8 flex flex-wrap justify-center lg:justify-start gap-3 sm:gap-4 items-center">
          {isExt ? (
            <a
              href={ctaUrl}
              target={ctaUrl.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="text-white text-[15px] sm:text-[16px] md:text-[18px] gap-2.5 sm:gap-3 flex items-center border-2 rounded-full p-[2px] pr-4 sm:pr-5 border-lightpink font-medium group transition-all duration-300 hover:bg-white/10"
            >
              {ctaContent}
            </a>
          ) : (
            <Link
              href={ctaUrl}
              target={ctaUrl.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="text-white text-[15px] sm:text-[16px] md:text-[18px] gap-2.5 sm:gap-3 flex items-center border-2 rounded-full p-[2px] pr-4 sm:pr-5 border-lightpink font-medium group transition-all duration-300 hover:bg-white/10"
            >
              {ctaContent}
            </Link>
          )}
          <ClientsCount />
        </div>
      </div>
    </div>
  );
};

export default Revenue;
