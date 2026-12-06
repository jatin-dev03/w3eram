"use client";
import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCarouselActivity, useCarouselReady } from "@/hooks/use-carousel-activity";

const Certificate = ({ props,slug }: any) => {
  const [isDesktop, setIsDesktop] = useState(false);
  const { setElement, ready } = useCarouselReady();
  const autoplay = useRef(
    Autoplay({ delay: 1500, stopOnInteraction: false, stopOnMouseEnter: false, playOnInit: false })
  );


  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");

    const updateViewport = () => {
      setIsDesktop(mediaQuery.matches);
    };

    updateViewport();
    mediaQuery.addEventListener("change", updateViewport);

    return () => {
      mediaQuery.removeEventListener("change", updateViewport);
    };
  }, []);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      active: ready,
      loop: true,
      align: "start",
      slidesToScroll: 1,
    },
    isDesktop ? [autoplay.current] : slug=="professional-seo-services"?[autoplay.current]:[]
  );
  const viewportRef = useCallback((node: HTMLDivElement | null) => {
    setElement(node);
    emblaRef(ready ? node : null);
  }, [setElement, emblaRef, ready]);
  useCarouselActivity(emblaApi, ready);

  return (
    <div id="featured-awards" data-featured-awards="" className="w-full border-b border-lightblue pt-10 md:py-10 ">
      <div className="w-full xl:w-[95%] 2xl:w-[80%] mx-auto px-4 lg:px-[30px]">
        <div
          className="text-homeblack leading-none lg:leading-[45px] capitalize font-bold"
          dangerouslySetInnerHTML={{
            __html: props || "<h2> Featured Awards & Recognitions</h2>",
          }}
        />

        {/* Embla Carousel */}
        <div className="mt-10 overflow-hidden" ref={viewportRef} data-awards-carousel>
          <div className="flex">
            {[1, 2, 3, 4, 5].map((elem: number, index: number) => (
              <div
                key={index}
                className="px-2 shrink-0  md:basis-[25%] sm:basis-[33.33%] xs:basis-[50%] basis-full"
              >
                <Image
                  src={`/award/award${elem}.webp`}
                  width={400}
                  height={300}
                  alt="Awards"
                  className="cursor-pointer mx-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Certificate;
