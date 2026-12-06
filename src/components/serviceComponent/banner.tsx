import DynamicPoints from "@/Data/RandomPoints.json";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { GoArrowUpRight } from "react-icons/go";
import styles from "./banner.module.css";
import { htmlContent } from "@/util/html";
import HeroFeatureCard from "./HeroFeatureCard";
import { Award, BriefcaseBusiness, Building, FolderOpen, Smile, Trophy, UserCheck, Users } from "lucide-react";

import { normalizeUrl, isExternalUrl } from "@/util/url";

const SeoAuditCta = dynamic(() => import("@/components/serviceComponent/SeoAuditCta"), {
  loading: () => null,
});
const BannerStats = dynamic(() => import("@/components/serviceComponent/BannerStats"), {
  loading: () => null,
});

const Banner = ({
  image_alt,
  image,
  text1,
  link1,
  text2,
  link2,
  title,
  description,
  slug,
  highlight_title,
  highlight_subtitle,
}: any) => {
  const hasHighlightData =
    typeof highlight_title === "string" &&
    highlight_title.trim().length > 0 &&
    typeof highlight_subtitle === "string" &&
    highlight_subtitle.trim().length > 0;

  const randomPoints = [...DynamicPoints.statistics]
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  const rawLink1 =
    slug === "digital-marketing-services" || slug === "professional-seo-services"
      ? "/contact-us/"
      : link1;
  const url1 = normalizeUrl(rawLink1);
  const url2 = normalizeUrl(link2);

  const ctaClasses =
    "text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300";

  const CTAContent = ({ content }: { content: string }) => (
    <>
      <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
        <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
      </span>
      <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
        {content}
      </span>
    </>
  );

  const isChatGptAds =
    typeof slug === "string" &&
    slug.replace(/^\/+|\/+$/g, "") === "sem/services/chatgpt-advertising";

  return (
    <div className=" bg-[url('/images/priya/banner1-bg.svg')] bg-center bg-cover bg-no-repeat">
      <div className="flex flex-col justify-center w-full h-fit py-4 bg-center">
        <div className="mx-auto xl:w-[95%] 2xl:w-[80%] px-6 flex justify-center">
          <div className="flex justify-between flex-wrap lg:flex-nowrap  items-start py-4 md:py-10 gap-7">
            <div className=" w-fit  !lg:w-1/2 items-center lg:items-start flex flex-col gap-6">
              <h1 className=" text-white  font-bold">{title || ""}</h1>

              <div className={styles.bannerDescription}>
                <div
                  className="text-white! text-[20px] text-justify [&_p]:tracking-[-0.3px]
    [&_p]:[word-spacing:-2px]"
                  dangerouslySetInnerHTML={htmlContent(description)}
                ></div>
              </div>
              <div className="flex  gap-3 justify-center md:justify-start sm:gap-5 items-center">
                {slug !== "seo/services/seo-audit" ? (
                  url1 && text1 ? (
                    isExternalUrl(url1) ? (
                      <a
                        href={url1}
                        target={url1.startsWith("tel:") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className={ctaClasses}
                      >
                        <CTAContent content={text1} />
                      </a>
                    ) : (
                      <Link
                        href={url1}
                        target={url1.startsWith("tel:") ? undefined : "_blank"}
                        rel="noopener noreferrer"
                        className={ctaClasses}
                      >
                        <CTAContent content={text1} />
                      </Link>
                    )
                  ) : null
                ) : (
                  <SeoAuditCta />
                )}

                {url2 &&
                  text2 &&
                  slug !== "seo/services/seo-audit" &&
                  (isExternalUrl(url2) ? (
                    <a
                      href={url2}
                      target={url2.startsWith("tel:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className={ctaClasses}
                    >
                      <CTAContent content={text2} />
                    </a>
                  ) : (
                    <Link
                      href={url2}
                      target={url2.startsWith("tel:") ? undefined : "_blank"}
                      rel="noopener noreferrer"
                      className={ctaClasses}
                    >
                      <CTAContent content={text2} />
                    </Link>
                  ))}
              </div>

         
            </div>


            <div className="w-full  flex justify-center !lg:w-1/2 rounded-lg lg:block">
              <div>
                {hasHighlightData ? (
                  <HeroFeatureCard
                    image={image}
                    imageAlt={image_alt}
                    featureValue={highlight_title}
                    featureText={highlight_subtitle}
                    slug={slug}
                    {...(isChatGptAds
                      ? {
                          badgeValue: "",
                          badgeText: "AI Focused ChatGPT Ads Management",
                        }
                      : {})}
                  />
                ) : (
                  image && (
                    <div className="flex justify-center">
                      <Image
                        src={image}
                        alt={image_alt || "W3Era service expert"}
                        height={490}
                        width={490}
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 640px) 85vw, (max-width: 1024px) 70vw, 490px"
                        className="h-auto w-full max-w-[490px]"
                      />
                    </div>
                  )
                )}
                <BannerStats randomPoints={randomPoints} imageAlt={image_alt} />
              </div>
            </div>
          </div>
        </div>
      </div>{" "}
    </div>
  );
};

export default Banner;


