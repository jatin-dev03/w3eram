"use client"

import type React from "react"

import { useState, useId } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { FaMinus } from "react-icons/fa"
import { GoPlus } from "react-icons/go"
import Image from "next/image"
import { htmlContent } from "@/util/html"

const StyledWrapper = ({ children }: { children: React.ReactNode }) => (
  <div className="prose prose-sm max-w-none">{children}</div>
)

interface ServiceCard {
  service_name?: string
  title?: string
  description?: string
  icon?: string
  icon_alt?: string
}

interface ServiceAccordionProps {
  card: ServiceCard[]
  prioritizeFirstImage?: boolean
}

function ServiceContent({
  item,
  index,
  isActive,
  prioritizeFirstImage,
}: {
  item: ServiceCard
  index: number
  isActive: boolean
  prioritizeFirstImage: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className="rounded-lg bg-white"
      aria-hidden={!isActive}
    >
      <div className="flex flex-col items-start justify-start px-3 pt-4 text-homeblack md:p-8">
        <h3 className="mb-5 text-start text-[17px] font-extrabold text-blue md:mb-8 md:text-[1.6rem]">
          {item?.title}
        </h3>

        <Image
          width={1000}
          height={560}
          src={item?.icon || "/images/priya/technique_banner.webp"}
          alt={item?.icon_alt || "Technique Banner"}
          className="mb-4 h-auto w-full rounded-lg"
          sizes="(max-width: 768px) 100vw, 70vw"
          priority={prioritizeFirstImage && index === 0}
        />

        <StyledWrapper>
          <div
            className="text-homegrey"
            dangerouslySetInnerHTML={htmlContent(
              item?.description || "No description available."
            )}
          />
        </StyledWrapper>
      </div>
    </motion.div>
  )
}

export default function ServiceAccordion({ card = [], prioritizeFirstImage = true }: ServiceAccordionProps) {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0)
  const accordionId = useId().replace(/[^a-zA-Z0-9-_]/g, "")
  const getPanelId = (index: number) => `service-panel-${accordionId}-${index}`

  if (!card.length) {
    return <div>No services available</div>
  }

  return (
    <div className="my-8 md:my-10">
      <div className="md:hidden">
        {card.map((elem, index) => {
          const label = elem?.service_name || elem?.title
          const isActive = selectedServiceIndex === index

          return (
            <div key={index} className="border-b border-gray-300">
              <button
                type="button"
                className={`flex w-full items-center justify-between bg-white p-4 text-left text-md font-semibold transition-colors duration-300 ${
                  isActive ? "text-pink" : "text-homeblack"
                }`}
                onClick={() => setSelectedServiceIndex(index)}
                aria-expanded={isActive}
                aria-controls={getPanelId(index)}
              >
                <span>{label}</span>
                <span className="transition-transform duration-300">
                  {isActive ? <FaMinus /> : <GoPlus />}
                </span>
              </button>
            </div>
          )
        })}
      </div>

      <div className="mt-6 flex flex-col gap-6 md:mt-10 md:flex-row md:items-start md:justify-between">
        <div
          role="tablist"
          aria-orientation="vertical"
          className="hidden flex-col gap-3 md:flex md:w-[320px] lg:w-[300px]"
        >
          {card.map((elem, index) => {
            const label = elem?.service_name || elem?.title
            const isActive = selectedServiceIndex === index

            return (
              <button
                key={index}
                type="button"
                role="tab"
                id={`service-tab-${accordionId}-${index}`}
                onClick={() => setSelectedServiceIndex(index)}
                className={`w-full cursor-pointer rounded-xl px-4 py-4 text-center text-homeblack transition-all duration-150 ease-in-out hover:shadow-lg ${
                  isActive
                    ? "border border-lightblue bg-lightblue/10 text-pink shadow-lg"
                    : "bg-white"
                }`}
                aria-selected={isActive}
                aria-controls={getPanelId(index)}
              >
                <span className="text-[16px] font-semibold!">{label}</span>
              </button>
            )
          })}
        </div>

        <div className="w-full rounded-lg bg-white pb-8 shadow-md">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedServiceIndex}
              role="tabpanel"
              id={getPanelId(selectedServiceIndex)}
              aria-labelledby={`service-tab-${accordionId}-${selectedServiceIndex}`}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
            >
              <ServiceContent
                item={card[selectedServiceIndex]}
                index={selectedServiceIndex}
                isActive
                prioritizeFirstImage={prioritizeFirstImage}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}
