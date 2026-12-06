"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

interface BannerStatsProps {
  imageAlt: string;
  randomPoints: Array<{
    value?: string;
    title?: string;
    description?: string;
  }>;
}

export default function BannerStats({ imageAlt, randomPoints }: BannerStatsProps) {
  const [isMobile, setIsMobile] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev === randomPoints.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? randomPoints.length - 1 : prev - 1));
  };

  if (isMobile) {
    return (
      <div className="w-full mt-6 relative px-4 pb-12">
        <div className="custom-slider relative">
          <div className="flex justify-center">
            {randomPoints.length > 0 && (
              <div className="flip-card mx-auto min-w-[180px] size-[180px] min-h-[180px]">
                <div className="flip-card-inner">
                  <div className="flip-card-front flex items-center justify-center p-2 text-center">
                    <Image
                      src={"/case-study/tick_banner.webp"}
                      alt={imageAlt}
                      height={100}
                      width={100}
                      className="absolute z-50 -top-10 left-10"
                    />
                    <div className="title text-[14px]">
                      <span className="text-[28px] text-blue">{randomPoints[currentSlide]?.value}</span>
                      <br />
                      {randomPoints[currentSlide]?.title}
                    </div>
                  </div>
                  <div className="flip-card-back flex items-center justify-center p-2 text-center">
                    <Image
                      src="/case-study/tick_banner.webp"
                      alt="Tick Back"
                      height={100}
                      width={100}
                      className="absolute z-50 -top-10 right-10"
                    />
                    <div className="title text-[14px]">{randomPoints[currentSlide]?.description}</div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={prevSlide}
            className="absolute top-1/2 left-0 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-md"
            aria-label="Previous slide"
          >
            <ChevronLeft className="text-blue w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute top-1/2 right-0 -translate-y-1/2 bg-white/80 rounded-full p-1 shadow-md"
            aria-label="Next slide"
          >
            <ChevronRight className="text-blue w-5 h-5" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex w-full mt-6 justify-center gap-2 sm:gap-3 flex-wrap">
      {randomPoints.map((point, index) => (
        <div key={index} className="flip-card mt-10 sm:mt-0 min-w-[180px] size-[180px] min-h-[180px] lg:min-w-[150px] lg:min-h-[150px] lg:w-[150px] lg:h-[150px] 2xl:min-w-[180px] 2xl:min-h-[180px] 2xl:w-[180px] 2xl:h-[180px]">
          <div className="flip-card-inner">
            <div className="flip-card-front flex items-center justify-center p-2 text-center">
              <Image
                src={"/case-study/tick_banner.webp"}
                alt={imageAlt}
                height={100}
                width={100}
                className="absolute z-50 -top-10 left-10"
              />
              <div className="title text-[14px]">
                <span className="text-[20px] 2xl:text-[28px] text-blue">{point?.value}</span>
                <br />
                {point?.title}
              </div>
            </div>
            <div className="flip-card-back flex items-center justify-center p-2 text-center">
              <Image
                src="/case-study/tick_banner.webp"
                alt="Tick Back"
                height={100}
                width={100}
                className="absolute z-50 -top-10 right-10"
              />
              <div className="title text-[12px] 2xl:text-[14px]">{point?.description}</div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
