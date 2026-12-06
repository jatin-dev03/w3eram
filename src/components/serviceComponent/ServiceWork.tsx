'use client';

import React from 'react';
import Image from 'next/image';
import ClientsCount from '@/components/CommonComponent/ClientsCount';
import Link from 'next/link';
import Button from '@/components/CommonComponent/button';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';

const ServiceWork = () => {
  // Optimized Embla carousel configuration with smooth transition duration and touch handling
  const [emblaRef] = useEmblaCarousel(
    { 
      loop: true, 
      align: 'center',
      duration: 30,
      skipSnaps: false,
    },
    [Autoplay({ delay: 3500, stopOnInteraction: false, stopOnMouseEnter: true })]
  );

  return (
    <div className='bg-lightblue'>
      <div className='2xl:w-[75%] mx-auto px-4 lg:w-[90%] w-full lg:px-6 py-12'>

        <h2 className="text-3xl lg:text-4xl font-bold text-center md:text-left text-homeblack mb-8">
          Our Work: Building Digital Excellence
        </h2>

        <p className="text-homegrey text-[16px] lg:text-[18px] text-center md:text-left sm:w-[90%] mb-8">
          We design and develop websites blending creativity with functionality,
          resulting in seamless user experiences. From idea to execution, everything
          is uniquely designed to meet your unique business goals. Let&apos;s build
          a digital showroom that stands out and drives results!
        </p>

        {/* Carousel */}
        <div className='border-[10px] border-white rounded-3xl overflow-hidden bg-white shadow-sm'>
          <div className="embla overflow-hidden select-none" ref={emblaRef}>
            <div className="embla__container flex touch-pan-y will-change-transform">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((elem, index) => (
                <div
                  key={index}
                  className="embla__slide flex-[0_0_100%] min-w-0 w-full flex justify-center items-center relative aspect-[1423/712]"
                >
                  <Image
                    width={1423}
                    height={712}
                    src={`/images/servicework${elem}.webp`}
                    alt={`Service Work ${elem}`}
                    priority={index === 0}
                    loading={index === 0 ? undefined : 'lazy'}
                    className='rounded-2xl w-full h-auto object-cover'
                    sizes="(max-width: 1024px) 95vw, 1200px"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex w-full flex-col mt-12 items-center gap-2">
          <div>
            <Button href="/contact-us" content={`Let's Discuss Your Project`} />
          </div>
          <ClientsCount />
        </div>
      </div>
    </div>
  );
};

export default ServiceWork;
