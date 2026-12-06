"use client"

import React, { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const BlogCategoryHeader = ({ blogs }: any) => {
    
  const menuRef = useRef<HTMLUListElement>(null)

  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const scrollMenu = (direction: "left" | "right") => {
    if (!menuRef.current) return
    const container = menuRef.current
    const children = Array.from(container.children) as HTMLElement[]
    if (children.length === 0) return

    const containerLeft = container.scrollLeft
    const containerWidth = container.clientWidth

    if (direction === "right") {
      const target = children.find(
        (child) => child.offsetLeft + child.offsetWidth > containerLeft + containerWidth - 30
      )
      if (target) {
        container.scrollTo({
          left: Math.max(0, target.offsetLeft - 36),
          behavior: "smooth",
        })
        return
      }
    } else {
      const target = [...children]
        .reverse()
        .find((child) => child.offsetLeft < containerLeft - 10)
      if (target) {
        container.scrollTo({
          left: Math.max(0, target.offsetLeft - 36),
          behavior: "smooth",
        })
        return
      }
    }

    const scrollAmount = Math.max(160, Math.floor(containerWidth * 0.7))
    container.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }

  const checkScrollability = () => {
    if (menuRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = menuRef.current
      setCanScrollLeft(scrollLeft > 2)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 2)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      checkScrollability()
    }, 100)

    menuRef.current?.addEventListener("scroll", checkScrollability)
    window.addEventListener("resize", checkScrollability)

    return () => {
      clearTimeout(timer)
      menuRef.current?.removeEventListener("scroll", checkScrollability)
      window.removeEventListener("resize", checkScrollability)
    }
  }, [blogs?.category])

  const handleScroll = () => {
    setScrolled(window.scrollY > 0)
  }

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    return () => {
      window.removeEventListener("scroll", handleScroll)
    }
  }, [])

  return (
    <motion.div
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: "spring", stiffness: 80, damping: 15 }}
      className={`z-20 bg-transparent flex items-center justify-center w-full px-3 sm:px-4 ${
        scrolled ? "fixed top-14" : "absolute"
      }`}
    >
      {blogs?.category?.length > 0 && (
        <div className="relative z-20 w-full max-w-3xl mx-auto mt-2 sm:mt-4">
          {/* Category List Capsule */}
          <motion.div
            layout
            className="bg-white text-homeblack relative flex items-center z-40 shadow-sm py-2.5 sm:py-3.5 rounded-full overflow-hidden"
          >
            {/* Left Button & Fade */}
            <AnimatePresence>
              {canScrollLeft && (
                <motion.div
                  key="left-fade"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute left-0 top-0 bottom-0 z-50 flex items-center justify-start pl-1.5 sm:pl-2 pr-6 sm:pr-8 bg-gradient-to-r from-white via-white/95 to-transparent pointer-events-none rounded-l-full"
                >
                  <button
                    type="button"
                    onClick={() => scrollMenu("left")}
                    className="pointer-events-auto bg-pinkdarker text-white shadow-md p-1.5 sm:p-2 rounded-full hover:bg-pink transition-colors duration-200 focus:outline-none"
                    aria-label="Scroll categories left"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scrollable category list */}
            <ul
              ref={menuRef}
              className="flex gap-4 sm:gap-6 w-full overflow-x-auto scroll-smooth whitespace-nowrap scrollbar-hide no-scrollbar px-9 sm:px-12 text-sm sm:text-base"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
              onScroll={checkScrollability}
            >
              {blogs?.category.map(
                (section: any, index: number) => (
                  <motion.a
                    key={index}
                    href={`/blog/${section?.category_slug}/`}
                    className="relative cursor-pointer font-medium transition-colors duration-300 group hover:text-pinkdarker shrink-0 py-0.5"
                    whileTap={{ scale: 0.95 }}
                  >
                    {section?.name}
                    <motion.span
                      layoutId={`underline-${index}`}
                      className="absolute left-0 -bottom-1 bg-pink h-[2px] w-0 group-hover:w-full"
                      transition={{ duration: 0.3 }}
                    />
                  </motion.a>
                )
              )}
            </ul>

            {/* Right Button & Fade */}
            <AnimatePresence>
              {canScrollRight && (
                <motion.div
                  key="right-fade"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-0 bottom-0 z-50 flex items-center justify-end pr-1.5 sm:pr-2 pl-6 sm:pr-8 bg-gradient-to-l from-white via-white/95 to-transparent pointer-events-none rounded-r-full"
                >
                  <button
                    type="button"
                    onClick={() => scrollMenu("right")}
                    className="pointer-events-auto bg-pinkdarker text-white shadow-md p-1.5 sm:p-2 rounded-full hover:bg-pink transition-colors duration-200 focus:outline-none"
                    aria-label="Scroll categories right"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </motion.div>
  )
}

export default BlogCategoryHeader
