"use client";

import { BASE_URL } from "@/util/api";
import { htmlContent } from "@/util/html";
import axios from "axios";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const Client = ({ props, title ,slug}: any) => {
  const [clients, setClients] = useState<any>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const cards = props?.cards?.length ? props.cards : clients.slice(0, 6);

  useEffect(() => {
    if (props?.cards?.length) return;

    const fetchClients = async () => {
      try {
        const response = await axios.get(`${BASE_URL}our-clients/`);
        setClients(response?.data?.client[0]?.client_list || []);
      } catch (error) {
        console.error("Error fetching clients:", error);
      }
    };

    fetchClients();
  }, [props?.cards]);


  console.log("slug is undefained",slug)
  
  useEffect(() => {
    const container = scrollRef.current;
    if (!container || typeof window === "undefined" || cards.length <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
const allowMobileAutoplay = slug === "professional-seo-services";
    if (prefersReducedMotion || (!isDesktop && !allowMobileAutoplay)) return;

    let isPaused = false;

    const step = () => {
      if (isPaused) return;

      const maxScrollLeft = container.scrollWidth - container.clientWidth;
      const nextScrollLeft = container.scrollLeft + 181;

      if (nextScrollLeft >= maxScrollLeft - 1) {
        container.scrollTo({ left: 0, behavior: "smooth" });
        return;
      }

      container.scrollTo({ left: nextScrollLeft, behavior: "smooth" });
    };

    const intervalId = window.setInterval(step, 2200);
    const pause = () => {
      isPaused = true;
    };
    const resume = () => {
      isPaused = false;
    };

    container.addEventListener("mouseenter", pause);
    container.addEventListener("mouseleave", resume);
    container.addEventListener("touchstart", pause, { passive: true });
    container.addEventListener("touchend", resume);

    return () => {
      clearInterval(intervalId);
      container.removeEventListener("mouseenter", pause);
      container.removeEventListener("mouseleave", resume);
      container.removeEventListener("touchstart", pause);
      container.removeEventListener("touchend", resume);
    };
  }, [cards.length]);

  return (
    <div className="2xl:w-[76%] mx-auto w-[95%] xl:w-[95%] px-4">
      <div
        className="text-homeblack text-center 2xl:w-[76%] w-[98%] xl:w-[95%] mx-auto my-8"
        dangerouslySetInnerHTML={htmlContent(title)}
      />
      <div className="my-8 mx-auto border-2 rounded-2xl py-4 sm:p-4 border-lightblue overflow-hidden">
        <div
          ref={scrollRef}
          className="logos-scroll overflow-x-auto no-scrollbar scroll-smooth"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          <div className="flex gap-2 snap-x snap-mandatory">
            {cards.map((elem: any, i: number) => (
              <div
                key={i}
                className="group shrink-0 snap-start flex justify-center items-center border border-slate-100 rounded-sm w-[145px] xl:w-[165px] h-[120px] sm:size-[181px] p-1 basis-1/2 sm:basis-1/3 md:basis-1/4 lg:basis-1/5 xl:basis-1/6"
              >
                <Image
                  src={elem?.image}
                  alt={elem?.image_alt || "Client logo"}
                  height={95}
                  width={180}
                  sizes="(max-width: 640px) 145px, (max-width: 1280px) 165px, 181px"
                  className="grayscale group-hover:grayscale-0 w-[130px]! md:max-w-[160px] lg:w-[180px] transition-[filter] duration-300 ease-in-out"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <style jsx>{`
        .logos-scroll::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  );
};

export default Client;
