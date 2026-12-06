"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BASE_URL } from "@/util/api";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";

export default function Client() {
  const [clientList, setClientList] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const autoplay = useRef(
    Autoplay({ delay: 2500, stopOnInteraction: false })
  );

  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "start",
    },
    [autoplay.current]
  );

  useEffect(() => {
    async function fetchClientData() {
      try {
        const res = await fetch(`${BASE_URL}our-clients/`, {
          cache: 'force-cache',
        });
        if (!res.ok) throw new Error("Failed to fetch client data");

        const client = await res.json();
        const list = client?.client[0]?.client_list || [];
        setClientList(list);
      } catch (error) {
        console.error("Error fetching client data:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchClientData();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-20">
        <p>Loading clients...</p>
      </div>
    );
  }

  // break into slides of 36 logos (3x12)
  const chunkArray = (arr: any[], size: number) =>
    Array.from({ length: Math.ceil(arr.length / size) }, (_, i) =>
      arr.slice(i * size, i * size + size)
    );

  const slides = chunkArray(clientList, 36);

  return (
    <div className="w-full">
      <div className="w-full xl:w-[95%] 2xl:w-[85%] px-5 mx-auto py-12 lg:py-20">
        <h2 className="lg:text-[48px] text-[32px] font-bold text-black text-center">
          Our Top Clients
        </h2>

        <div className="mx-auto mt-10 w-full overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {slides.map((group, idx) => (
              <div
                key={idx}
                className="flex-[0_0_100%] px-2"
              >
                {/* grid inside each slide */}
                <div
                  className="
                    grid gap-4
                    grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6
                    2xl:grid-cols-12 2xl:grid-rows-3 
                  "
                >
                  {group.map((elem: any, i: number) => (
                    <div
                      key={i}
                      className="flex h-[120px] p-1 justify-center items-center border border-slate-100 rounded-md hover:shadow-md transition"
                    >
                      <Image
                        src={elem.image}
                        alt={elem.image_alt || "client-logo"}
                        width={120}
                        height={80}
                        className="grayscale hover:grayscale-0 transition duration-300 object-contain"
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
