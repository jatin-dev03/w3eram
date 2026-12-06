"use client";
import dynamic from "next/dynamic";
import React, { useCallback, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCarouselActivity, useCarouselReady } from "@/hooks/use-carousel-activity";

const Button = dynamic(() => import("@/components/CommonComponent/button"));

const DriveResults = ({ Data }: any) => {
  const { setElement, ready } = useCarouselReady();

  // --- Embla Autoplay
  const autoplay = useRef(
    Autoplay({ delay: 1000, stopOnInteraction: false, stopOnMouseEnter: false, playOnInit: false })
  );

  // --- Embla Setup
  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      active: ready,
      loop: true,
      align: "start",
      slidesToScroll: 1,

    },
    [autoplay.current]
  );
  const viewportRef = useCallback((node: HTMLDivElement | null) => {
    setElement(node);
    emblaRef(ready ? node : null);
  }, [setElement, emblaRef, ready]);
  useCarouselActivity(emblaApi, ready);

  // --- Title split util
  function splitStringByLastWords(text: any, numOfWords: number) {
    const words = text.split(" ");
    if (numOfWords >= words.length) {
      return { first: "", second: text };
    }
    const splitIndex = words.length - numOfWords;
    const firstPart = words.slice(0, splitIndex).join(" ");
    const secondPart = words.slice(splitIndex).join(" ");
    return { first: firstPart, second: secondPart };
  }

  const data = splitStringByLastWords(Data?.title || "", 3);

  return (
    <div className="w-full py-12 lg:py-10">
      <div className="px-4 w-full xl:w-[95%] 2xl:w-[75%] mx-auto">
        <div className="w-full sm:w-[75%] text-center mx-auto flex flex-col gap-3">
          <h2 className="leading-tight font-bold text-homeblack">
            {data.first} <span className="text-pink">{data.second}</span>
          </h2>
          <div
            className="text-[16px] lg:text-[18px] leading-[22px] text-homegrey"
            dangerouslySetInnerHTML={{ __html: Data?.description }}
          />
        </div>

        {/* Embla Carousel */}
        <div className="mx-auto mt-7 w-full lg:w-[90%] 2xl:w-[80%] border-2 rounded-2xl py-4 sm:p-4 border-lightblue overflow-hidden" ref={viewportRef} data-client-carousel>
          <div className="flex">
            {Data?.cards?.map((elem: any, i: number) => (
              <div
                key={i}
                className="
                  shrink-0 px-2 flex justify-center items-center
                  h-[120px] p-1 group border border-slate-100 rounded-sm
                  basis-[16.66%]   /* 6 slides default */
                  xl:basis-[20%]   /* 5 slides */
                  lg:basis-[25%]   /* 4 slides */
                  md:basis-[33.33%] /* 3 slides */
                  sm:basis-[50%]   /* 2 slides */
                "
              >
                <div className="relative w-[130px] h-[71px] md:w-[145px] md:h-[80px] lg:w-[160px] lg:h-[90px]">
                  <Image
                    src={elem.image}
                    alt={elem?.image_alt || "client logo"}
                    fill
                    className="object-contain grayscale group-hover:grayscale-0 transition duration-300 ease-in-out"
                    sizes="(max-width: 640px) 100px, (max-width: 768px) 120px, (max-width: 1024px) 140px, 160px"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center mt-5">
          <Button href={"/our-client-list"} content={"Join Our Growing List of Partners"} />
        </div>
      </div>
    </div>
  );
};

export default DriveResults;
