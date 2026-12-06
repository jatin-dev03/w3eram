"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { motion, useAnimationFrame, useMotionValue, useSpring, useTransform } from "framer-motion"
import { partners } from '@/Data/google-ads'

const SCROLL_SPEED = 0.05

function PartnersRow({ partners, direction }: { partners: any; direction: 1 | -1 }) {
  const [hovering, setHovering] = useState(false)
  const baseX = useMotionValue(0)
  const scrollX = useSpring(baseX, {
    damping: 50,
    stiffness: 400,
  })

  const rowRef = useRef<HTMLDivElement>(null)

  useAnimationFrame((time, delta) => {
    if (!rowRef.current || hovering) return
  
    const containerWidth = rowRef.current.offsetWidth
    const contentWidth = rowRef.current.scrollWidth
    const moveBy = SCROLL_SPEED * delta * direction
  
    let newX = baseX.get() + moveBy
  
    // Looping logic for infinite scroll
    if (direction === 1) {
      if (newX >= 0) {
        newX = -contentWidth / 3
      }
    } else {
      if (newX <= -contentWidth / 3) {
        newX = 0
      }
    }
  
    baseX.set(newX)
  })

  const x = useTransform(scrollX, (value) => `${value}px`)

  const orderedPartners =
    direction === 1
      ? [...partners.slice(-partners.length / 2), ...partners, ...partners.slice(0, partners.length / 2)]
      : [...partners, ...partners, ...partners]

  return (
    <div className="flex overflow-hidden">
      <motion.div
        ref={rowRef}
        style={{ x }}
        className="flex gap-6 md:gap-10 px-4"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        {orderedPartners.map((partner, index) => (
          <motion.div
            key={`${partner.id}-${index}`}
            className="w-[120px] md:w-[150px] h-[150px] flex flex-col items-center justify-center"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex flex-col items-center">
              <Image
                src={partner.image}
                alt={partner.name}
                width={100}
                height={60}
                className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300 brightness-50 hover:brightness-100"
              />
              <p className="text-xs md:text-sm text-center text-homegrey mt-2 font-medium">{partner?.name}</p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}

export function TrustedPartner() {
  return (
    <div className="w-full bg-lightblue">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="py-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-homeblack leading-tight">
            We Build Full-Funnel Growth Engines For Brands That Want Results
          </h2>
          <p className="text-base md:text-lg text-homegrey mt-4 font-normal">
            Our Google Ads experts won&apos;t stop until you start counting transactions and seeing real revenue come to life.
          </p>
        </div>
        
        <div className="overflow-hidden py-8">
          <PartnersRow partners={partners} direction={1} />
        </div>
        
        <div className="h-5 bg-darkblue"></div>
      </div>
    </div>
  )
}