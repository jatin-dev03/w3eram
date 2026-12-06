"use client";
import { Useapi } from '@/helpers/apiContext';
import ClientsCount from "@/components/CommonComponent/ClientsCount";
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef } from 'react';
import { GoArrowLeft, GoArrowRight } from 'react-icons/go';
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { useCarouselActivity } from "@/hooks/use-carousel-activity";
const Banner = ({ props }: any) => {
  const { toggleDropdown, basic_details } = Useapi();
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasBanner = Boolean(props);

  const autoplay = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnFocusIn: true, playOnInit: false })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
      slidesToScroll: 1,
      breakpoints: {
        "(max-width: 768px)": { slidesToScroll: 1 },
        "(max-width: 1024px)": { slidesToScroll: 2 },
        "(max-width: 1580px)": { slidesToScroll: 3 },
      },
    },
    [autoplay.current]
  );

  useCarouselActivity(emblaApi);

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const desktop = window.matchMedia("(min-width: 640px)");
    let inView = false;
    const syncVideo = () => {
      if (!desktop.matches) {
        video.pause();
        video.removeAttribute("poster");
        if (video.hasAttribute("src")) {
          video.removeAttribute("src");
          video.load();
        }
        return;
      }
      // The banner background preserves this poster before hydration or without JS.
      if (!video.hasAttribute("poster")) {
        video.poster = "/images/home-video-poster.webp";
      }
      if (inView && !document.hidden) {
        if (!video.hasAttribute("src")) {
          video.src = "https://rankfiller.blr1.cdn.digitaloceanspaces.com/w3era/home-banner.mp4";
        }
        void video.play().catch(() => { /* Keep the poster if autoplay is unavailable. */ });
      } else {
        video.pause();
      }
    };
    const observer = "IntersectionObserver" in window
      ? new IntersectionObserver(([entry]) => {
          inView = entry.isIntersecting;
          syncVideo();
        })
      : null;
    if (observer) observer.observe(video);
    else inView = true;
    desktop.addEventListener("change", syncVideo);
    document.addEventListener("visibilitychange", syncVideo);
    syncVideo();
    return () => {
      observer?.disconnect();
      desktop.removeEventListener("change", syncVideo);
      document.removeEventListener("visibilitychange", syncVideo);
      video.pause();
    };
  }, [hasBanner]);

  return (
    <div
      className={`w-full relative bg-blue banner min-h-[78vh]${hasBanner ? " sm:bg-[url('/images/home-video-poster.webp')] bg-cover bg-center bg-no-repeat" : ""}`}
      onClick={() => toggleDropdown('')}
    >
      {!props && (
        <Image
          src={"/images/home-video-poster.webp"}
          alt="Banner background"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={85}
        />
      )}

      {props && (
        <>
          <video
            ref={videoRef}
            data-home-banner-video=""
            preload="none"
            playsInline
            loop
            muted
            className="h-screen min-h-[700px] lg:h-screen hidden sm:block 2xl:h-[95vh] w-full object-cover transition-opacity duration-500"
          />

          <div className="w-full max-w-full sm:absolute px-4 sm:px-6 lg:px-2 h-full top-0 left-0 flex justify-center bg-[#1090D059] items-center min-h-[78vh] overflow-x-hidden">
            <div className="w-full max-w-full min-w-0 flex flex-col justify-around text-white py-10 lg:py-3 2xl:min-h-[60vh] items-start xl:w-[95%] 2xl:w-[80%] mx-auto">
              <div className="w-full max-w-full min-w-0 2xl:w-[80%]">
                <div
                  className="font-bold text-white! text-center sm:text-left text-[28px] lg:text-[32px] xl:text-[48px] 2xl:text-[62px] leading-tight xl:leading-[60px]"
                  dangerouslySetInnerHTML={{ __html: props?.title }}
                />
                <h2 className="text-[22px] lg:text-[28px] text-center sm:text-left font-semibold mt-3">
                  {props?.subtitle}
                </h2>
                <p className="text-[16px] lg:text-[17px] text-center sm:text-left mt-2">
                  {props?.description}
                </p>
                <div className="flex mt-3 flex-wrap gap-4 justify-center md:justify-start items-center w-full">
                  <Link
                    href="/get-a-free-strategy-review/"
                    className="w-full sm:w-auto md:w-fit flex items-center hover:bg-white bg-pinkdarker hover:text-pinkdarker font-medium justify-center px-4 md:px-6 xl:px-8 text-white rounded-md h-[52px] md:h-[55px] group transition duration-300 text-center"
                  >
                    <span className="transition-transform duration-300 group-hover:-translate-x-2 text-[15px] sm:text-[17px] md:text-[18px] xl:text-[20px]">
                      Get Your Free SEM Growth Strategy
                    </span>
                    <GoArrowRight className="text-[20px] opacity-0 group-hover:opacity-100 transition duration-300 group-hover:translate-x-2 hidden sm:inline-block" />
                  </Link>
                  <Link
                    href={`tel:${basic_details?.basic_details[0].phonenumber || ''}`}
                    className="w-full sm:w-auto md:w-fit flex items-center h-[52px] md:h-[55px] justify-center px-4 md:px-6 xl:px-8 bg-white text-pinkdarker font-medium hover:text-white rounded-md group hover:bg-pinkdarker transition duration-300 text-center"
                  >
                    <span className="transition-transform duration-300 group-hover:-translate-x-2 text-[15px] sm:text-[17px] md:text-[18px] xl:text-[20px]">
                      Talk to Our SEM Experts
                    </span>
                    <GoArrowRight className="text-[20px] opacity-0 group-hover:opacity-100 transition duration-300 group-hover:translate-x-2 hidden sm:inline-block" />
                  </Link>
                  <div className="w-full sm:w-auto flex justify-center sm:justify-start items-center">
                    <ClientsCount />
                  </div>
                </div>
              </div>

              <div className="mt-5 w-full">
                <div className="flex justify-between items-center">
                  <p className="text-[24px] lg:text-[28px] font-medium">
                    {props?.our_core_services}
                  </p>
                  <div className="flex gap-2 text-[24px]">
                    <div
                      className="arrow left hover:text-pink cursor-pointer text-[24px]"
                      onClick={scrollPrev}
                    >
                      <GoArrowLeft />
                    </div>
                    <div
                      className="arrow right hover:text-pink cursor-pointer text-[24px]"
                      onClick={scrollNext}
                    >
                      <GoArrowRight />
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5 w-full max-w-full min-w-0">
                <div className="overflow-hidden w-full max-w-full min-w-0" ref={emblaRef} data-banner-carousel>
                  <div className="flex -ml-4 min-w-0">
                    {props?.card?.map((service: any, index: number) => (
                      <div
                        key={service?.id ?? `banner-card-${index}`}
                        className="pl-4 min-w-0 flex-[0_0_100%] sm:flex-[0_0_50%] lg:flex-[0_0_33.333%] xl:flex-[0_0_25%]"
                      >
                        <div
                          style={{ animationDelay: `${index * 0.1}s` }}
                          className="banner-stat-card rounded-2xl border hover:bg-white/60 hover:backdrop-blur-xs smooth3 h-[180px] hover:text-homeblack group p-5 flex flex-col justify-between"
                        >
                          <div className="flex justify-between items-center">
                            <div className="text-[20px] font-medium group-hover:font-semibold">
                              {service.title}
                            </div>
                          </div>
                          <p className="mt-3 text-[16px] lg:text-[18px] group-hover:text-homegrey">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Banner;
