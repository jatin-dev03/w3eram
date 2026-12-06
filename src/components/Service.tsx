'use client'
import React, { useCallback, useEffect, useRef, useState } from 'react'
import data from '@/Data/Webdevelopment.json'
import Image from 'next/image'
import Button from '@/components/CommonComponent/button'
import Link from 'next/link'
import ClientsCount from '@/components/CommonComponent/ClientsCount'
import { IoCheckmarkDoneOutline } from 'react-icons/io5'
import { GoArrowLeft, GoArrowRight } from 'react-icons/go'
import useEmblaCarousel from 'embla-carousel-react'

const Service = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true })
  const [selectedIndex, setSelectedIndex] = useState(0)

  // autoplay ref
  const autoplayRef = useRef<NodeJS.Timeout | null>(null)

  // autoplay function
  const autoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current)
    autoplayRef.current = setInterval(() => {
      emblaApi?.scrollNext()
    }, 5000)
  }, [emblaApi])

  useEffect(() => {
    if (!emblaApi) return
    autoplay()
    emblaApi.on('select', () => setSelectedIndex(emblaApi.selectedScrollSnap()))
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current)
    }
  }, [emblaApi, autoplay])

  const nextSlide = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])
  const prevSlide = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const goToSlide = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index)
      const sliderElement = document.querySelector('.slidehere')
      sliderElement?.scrollIntoView({ behavior: 'smooth' })
    },
    [emblaApi]
  )

  return (
    <>
      <div className="2xl:w-[75%] px-4 mx-auto lg:w-[90%] py-12">
        <h2 className="text-center text-3xl lg:text-4xl font-bold text-homeblack mb-8">
          {data.service.title}
        </h2>
        <p className="text-center text-homegrey text-[16px] lg:text-[18px] md:w-[80%] mx-auto mb-12">
          {data.service.description}
        </p>
        <div className="w-full gap-5 justify-center my-8 flex flex-wrap">
          {data.service.services.map((service, index) => (
            <div
              key={index}
              onClick={() => goToSlide(index)}
              className="flex justify-center h-[214px] w-[214px] border-grey group border-2 items-center flex-col gap-3 hover:bg-blue rounded-lg hover:text-white text-blue bg-white duration-300 cursor-pointer"
            >
              <Image
                src={service.icon}
                height={60}
                width={60}
                alt="web development process"
                className="group-hover:filter group-hover:brightness-0 group-hover:invert"
              />
              <p className="text-center text-[18px] font-medium">{service.icon_title}</p>
            </div>
          ))}
          <div className="flex xl:w-[31%] slidehere flex-col mt-8 justify-center items-center gap-2">
            <div>
              <Button href="/contact-us" content={`Let's Discuss Your Project`} />
            </div>
            <ClientsCount />
          </div>
        </div>
      </div>

      {/* Embla Slider */}
      <div className="bg-lightblue py-8">
        <div className="2xl:w-[75%] mx-auto w-[98%] overflow-x-hidden px-4 lg:w-[90%]">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {data.service.services.map((service, index) => (
                <div key={index} className="shrink-0 w-full">
                  <div className="flex border-b-2 pb-5 border-blue justify-between w-full">
                    <p className=" text-[32px] md:text-[38px] text-homeblack font-bold">{service.title}</p>
                    <div className="flex justify-center gap-3">
                      <button
                        onClick={prevSlide}
                        className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full bg-lightpink text-[24px] text-foreground transition-colors hover:text-white hover:bg-pink"
                        aria-label="Previous slide"
                      >
                        <GoArrowLeft className="h-6 w-6" />
                      </button>
                      <button
                        onClick={nextSlide}
                        className="flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-full bg-lightpink text-[24px] text-foreground transition-colors hover:text-white hover:bg-pink"
                        aria-label="Next slide"
                      >
                        <GoArrowRight className="h-6 w-6" />
                      </button>
                    </div>
                  </div>
                  <div className="flex flex-col lg:flex-row justify-between items-center gap-8 mt-6">
                    <div className="w-full lg:w-[58%] xl:w-[60%]">
                      <p className="text-[18px] lg:text-[20px] text-homegrey leading-relaxed">{service.description}</p>
                      <p className="text-[22px] mt-4 mb-3 font-bold lg:text-[24px] text-homeblack">
                        {service.subtitle}
                      </p>
                      <div className="space-y-2.5">
                        {service.pionts.map((point: any, i: any) => {
                          const description = (point.descritpion || point.desctiption || point.description)?.trim();
                          return (
                            <div key={i} className="flex items-start gap-2 text-[16px] lg:text-[17px] leading-relaxed">
                              <IoCheckmarkDoneOutline className="text-blue shrink-0 mt-1 text-[20px]" />
                              <p className="text-homegrey">
                                <span className="text-homeblack font-semibold mr-1.5">
                                  {point.title?.trim()}
                                </span>
                                {description}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex w-[245px] flex-col mt-6 items-center gap-2">
                        <div>
                          <Button href="/contact-us" content="Get a Quote Now!" />
                        </div>
                        <ClientsCount />
                      </div>
                    </div>
                    <div className="hidden lg:flex lg:w-[40%] xl:w-[38%] justify-center items-center shrink-0">
                      <Image
                        src={service.image}
                        height={407}
                        width={557}
                        alt="web development process"
                        className="object-contain"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Service
