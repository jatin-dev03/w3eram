import React from "react";
import Image from "next/image";
import { FaHeadphones, FaPhoneAlt } from "react-icons/fa";
import Link from "next/link";
import { normalizeUrl, isExternalUrl } from "@/util/url";

const Engagement1 = ({ props }: any) => {
  const url1 = normalizeUrl(props?.link1 || props?.link_url1);
  const text1 = props?.text1 || props?.link_text1;

  const url2 = normalizeUrl(
    props?.link_url || props?.link_url2,
    "/get-a-free-quote/"
  );
  const text2 =
    props?.link_text ||
    props?.link_text2 ||
    "Get Your Business Growth Strategy With W3era";

  return (
 
<div className="w-full px-4">
  <div className="w-full lg:w-[95%] 2xl:w-[77%] mx-auto bg-blue rounded-2xl flex gap-6 lg:gap-8 flex-col md:flex-row justify-around items-center py-10 px-6 sm:px-8 shadow-lg">
    
    <Image
      src="/images/priya/girlbanner.png"
      alt="Award"
      width={447}
      height={300}
      loading="lazy"
      className="w-full max-w-[360px] lg:max-w-[420px] h-auto shrink-0"
    />

    <div className="w-full md:flex-1 lg:max-w-[650px] xl:max-w-[700px] text-white text-center lg:text-left">
      
      <h2 className="text-[28px] sm:text-[32px] md:text-[38px] font-semibold">
        {props?.title ||
          "Boost Your E-commerce Sales with W3era’s Digital Marketing Expertise"}
      </h2>

      <div
        className="text-white text-[22px] sm:text-[26px] md:text-[28px] font-semibold mt-4"
        dangerouslySetInnerHTML={{
          __html:
            props?.description || "Contact us today to maximize your ROI!",
        }}
      />

      <div className="mt-5 flex flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4">

        {/* First Button */}
        {text1 &&
          url1 &&
          (isExternalUrl(url1) ? (
            <a
              href={url1}
              target={url1.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-5 rounded-xl bg-pink text-white text-[15px] sm:text-[16px] lg:text-[17px] font-medium cursor-pointer transition-all duration-300 hover:bg-white hover:text-pink whitespace-nowrap inline-flex items-center justify-center gap-2 border border-transparent shadow-sm"
            >
              <FaPhoneAlt className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{text1}</span>
            </a>
          ) : (
            <Link
              href={url1}
              target={url1.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-5 rounded-xl bg-pink text-white text-[15px] sm:text-[16px] lg:text-[17px] font-medium cursor-pointer transition-all duration-300 hover:bg-white hover:text-pink whitespace-nowrap inline-flex items-center justify-center gap-2 border border-transparent shadow-sm"
            >
              <FaPhoneAlt className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{text1}</span>
            </Link>
          ))}

        {/* Second Button */}
        {text2 &&
          url2 &&
          (isExternalUrl(url2) ? (
            <a
              href={url2}
              target={url2.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-5 rounded-xl bg-white text-pink text-[15px] sm:text-[16px] lg:text-[17px] font-medium cursor-pointer transition-all duration-300 hover:bg-pink hover:text-white whitespace-nowrap inline-flex items-center justify-center gap-2 border border-transparent shadow-sm"
            >
              <FaHeadphones className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{text2}</span>
            </a>
          ) : (
            <Link
              href={url2}
              target={url2.startsWith("tel:") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className="w-full sm:w-auto h-12 px-5 rounded-xl bg-white text-pink text-[15px] sm:text-[16px] lg:text-[17px] font-medium cursor-pointer transition-all duration-300 hover:bg-pink hover:text-white whitespace-nowrap inline-flex items-center justify-center gap-2 border border-transparent shadow-sm"
            >
              <FaHeadphones className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <span>{text2}</span>
            </Link>
          ))}

      </div>

    </div>
  </div>
</div>

  );
};

export default Engagement1;