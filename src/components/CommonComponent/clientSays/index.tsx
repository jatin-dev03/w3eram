"use client";
import { useState } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import PlayIcon from "@/components/CommonComponent/PlayIcon";

const ClientVideoPlayer = dynamic(
  () => import("@/components/CommonComponent/clientSays/ClientVideoPlayer"),
  { ssr: false }
);

export default function Data({ props ,testimonial_title,title='',description=''}: any) {
  
  const [active, setActive] = useState<number | null>(null);

  function splitStringByLastWords(text: any, numOfWords: number) {
    const words = text.split(" "); // Split the string by spaces to get individual words

    if (numOfWords >= words.length) {
      return { first: "", second: text };
    }

    const splitIndex = words.length - numOfWords;
    const firstPart = words.slice(0, splitIndex).join(" ");
    const secondPart = words.slice(splitIndex).join(" ");
    return { first: firstPart, second: secondPart };
  }
  const heading = splitStringByLastWords(
    testimonial_title ? testimonial_title : title || props?.title || "",
    3
  );

  return (
    <div className="w-full bg-lightblue py-10 lg:py-10">
      <div className="w-full px-4 xl:w-[95%]  2xl:w-[80%] mx-auto">
        <div className="md:w-[60%] mx-auto text-center">
          {/* Title */}
          <h2 className="font-bold text-homeblack mt-4 text-center leading-tight">
            {heading.first} <span className="text-pink">{heading.second}</span>
          </h2>
          {/* Description */}
          <div
            className="text-[16px] lg:text-[18px] text-homegrey mt-4 text-center lg:leading-tight"
            dangerouslySetInnerHTML={{ __html: description|| props?.description || "" }}
          ></div>
        </div>
          {/* Testimonial Cards */}
        <div className="flex flex-wrap lg:flex-nowrap justify-center gap-8 items-center mt-12">
          {props?.cards?.map((cardprops: any, index: number) => {
            const hasVideo = Boolean(cardprops?.video);

            return (
              <div
                key={index}
                className=" min-h-[520px] 2xl:min-h-[620px] h-full rounded-xl w-[350px] sm:w-[404px] bg-white overflow-hidden flex flex-col"
              >
                {active === index && hasVideo ? (
                  <ClientVideoPlayer
                    video={cardprops?.video}
                    onClose={() => setActive(null)}
                  />
                ) : (
                  <div className="h-[250px] 2xl:h-[317px] w-full relative">
                    <div className="relative min-h-[250px] 2xl:min-h-[317px] w-[404px] bg-cover">
                      <div className="h-full w-full">
                        <Image
                           unoptimized
                          src={cardprops?.thumbnail || "/images/slient-says-card.png"}
                          height={317}
                          className="2xl:h-[317px] h-[250px]"
                          width={404}
                          alt={cardprops?.thumbnail_alt || cardprops.description}
                          sizes="(max-width: 640px) 350px, 404px"
                        />
                      </div>
                      {hasVideo && (
                        <button
                          type="button"
                          className="absolute inset-0 bg-linear-to-b/srgb from-transparent to-black/10 flex flex-col justify-between h-full p-4 cursor-pointer"
                          onClick={() => setActive(index)}
                          aria-label={`Play testimonial video ${index + 1}`}
                        >
                          <span className="flex flex-col justify-center items-center py-20">
                            <span className="bg-pink w-[53px] h-[53px] flex justify-center items-center rounded-full">
                              <PlayIcon className="text-[28px] text-white" />
                            </span>
                          </span>
                          <span className="text-left border-l-2 border-pink px-4"></span>
                        </button>
                      )}
                    </div>
                  </div>
                )}
              {/* Content */}
                <div className="flex flex-col justify-between grow p-4">
                  <div className="m-2 flex flex-col -gap-2">
                    <Image
                      src={"/images/uppercoma.svg"}
                      height={18}
                      width={18}
                      alt="Upper Coma"
                    />
                    <p className=" text-[16px]  text-center text-homeblack">
                      {cardprops.description ||
                        "Professionals at W3Era are incredible. Simply dummy text of the printing."}
                    </p>
                    <div className="flex w-full justify-end">
                      <Image
                        src={"/images/lovercoma.svg"}
                        height={18}
                        width={18}
                        alt="Lower Coma"
                      />
                    </div>
                  </div>
                  {/* Bottom Content */}
                  <div className="flex justify-center w-full mt-auto">
                    <div className="flex flex-col mb-4 items-center gap-2">
                      <p className="text-[22px] 2xl:text-[30px] font-semibold text-blue text-center">
                        {cardprops?.card1_title}
                      </p>
                      <p className="text-center text-homegrey text-[14px] 2xl:text-[16px]">
                        {cardprops?.card1_content}
                      </p>
                    </div>
                    <div className="w-[2px] min-h-full mx-2 bg-pink"></div>
                    <div className="flex flex-col pb-4 items-center gap-2">
                      <p className="text-[22px] 2xl:text-[30px] font-semibold text-blue text-center">
                        {cardprops?.card2_title}
                      </p>
                      <p className="text-center text-homegrey text-[14px] 2xl:text-[16px]">
                        {cardprops?.card2_content}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
