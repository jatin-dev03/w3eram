"use client"
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import DynamicPoints from '@/Data/RandomPoints.json';

function PortfolioCover() {
  const [randomPoints, setRandomPoints] = useState<any>([]);

  useEffect(() => {
    const shuffled = DynamicPoints.statistics.sort(() => 0.5 - Math.random());
    setRandomPoints(shuffled.slice(0, 3));
  }, []);

  return (
    <div className="w-full min-h-[60vh] flex items-center bg-[url('/images/priya/banner1-bg.svg')] bg-cover bg-center relative">

      <div className="container mx-auto px-4 relative z-10 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          
          <div className="p-6 md:p-8">
          <div className="text-white my-8">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
              W3era: <span className="text-blue-300">Driving Digital Growth</span> Globally
            </h1>
            <div className="w-20 h-1 bg-blue-400 mb-6"></div>
            <p className="text-xl md:text-2xl font-semibold mb-2">Strategic | Scalable | ROI-Focused</p>
          </div>

            <p className="text-lg md:text-xl text-white mb-4">
              Empowering <span className="font-bold text-blue-200">10,000+ Businesses</span> Across <span className="font-bold text-blue-200">30+ Countries</span>
            </p>

            <p className="italic text-white/90 mb-6 text-lg">
              Your Trusted Partner in SEO, Paid Media, Content, Social, Design, and More.
            </p>

            <p className="italic text-white/90 mb-5 text-lg">
            &quot;We don&apos;t just market. We transform brands with measurable growth.&quot;
            </p>
          </div>
          
          <div className="flex w-full justify-center gap-2 sm:gap-3 flex-wrap">
            {randomPoints?.map((point: any, index: number) => (
              <div
                key={index}
                className="flip-card mt-10 sm:mt-0 min-w-[180px] size-[180px] min-h-[180px]"
              >
                <div className="flip-card-inner">
                  <div className="flip-card-front flex items-center justify-center p-2 text-center">
                    <Image
                      src={"/case-study/tick_banner.webp"}
                      alt="Tick icon"
                      height={100}
                      width={100}
                      className="absolute z-50 -top-10 left-10"
                    />
                    <div className="title text-[14px]">
                      <span className="text-[28px] text-blue">
                        {point?.value}
                      </span>{" "}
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
                    <div className="title text-[14px]">
                      {point?.description}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default PortfolioCover;