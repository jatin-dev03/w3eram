"use client"
import { useEffect, useRef } from "react"
import { MdOutlineStar } from "react-icons/md"
import { CiUser } from "react-icons/ci"
import { RiVerifiedBadgeLine } from "react-icons/ri"
import { htmlContent } from "@/util/html"

const upworkData = [
  {
    review: "Ravi delivered good work on this SEO project and I enjoyed working with him.",
    project: "SEO Expert Needed for Shopify Store Optimization",
  },
  {
    review: "Not only is Ravi's communication great, he is an expert in his field. Highly recommended!",
    project: "SEO Consultant for eCommerce Website",
  },
  {
    review: "Ravi Kumar is relentless in his work and consistently shows high professionalism.",
    project: "Ongoing SEO & Technical Optimization",
  },
  {
    review: "Ravi delivered good work on this SEO project and I enjoyed working with him.",
    project: "SEO Expert Needed for Shopify Store Optimization",
  },
  {
    review: "Not only is Ravi's communication great, he is an expert in his field. Highly recommended!",
    project: "SEO Consultant for eCommerce Website",
  },
  {
    review: "Ravi Kumar is relentless in his work and consistently shows high professionalism.",
    project: "Ongoing SEO & Technical Optimization",
  },
]

const UpworkReviews = ({datawork}:any) => {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = scrollRef.current
    if (!container || typeof window === "undefined") return

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches
    if (prefersReducedMotion || !isDesktop) return

    let isPaused = false

    const step = () => {
      if (isPaused) return

      const firstCard = container.querySelector<HTMLElement>(".snap-start")
      const cardWidth = firstCard ? firstCard.offsetWidth + 16 : 300
      const maxScrollLeft = container.scrollWidth - container.clientWidth
      if (maxScrollLeft <= 0) return

      const nextScrollLeft = container.scrollLeft + cardWidth

      if (nextScrollLeft >= maxScrollLeft - 10) {
        container.scrollTo({ left: 0, behavior: "smooth" })
        return
      }

      container.scrollTo({ left: nextScrollLeft, behavior: "smooth" })
    }

    const intervalId = window.setInterval(step, 3500)
    const pause = () => {
      isPaused = true
    }
    const resume = () => {
      isPaused = false
    }

    container.addEventListener("mouseenter", pause)
    container.addEventListener("mouseleave", resume)
    container.addEventListener("touchstart", pause, { passive: true })
    container.addEventListener("touchend", resume)

    return () => {
      clearInterval(intervalId)
      container.removeEventListener("mouseenter", pause)
      container.removeEventListener("mouseleave", resume)
      container.removeEventListener("touchstart", pause)
      container.removeEventListener("touchend", resume)
    }
  }, [])

  const renderStars = (rating = 5) => {
    const stars = []
    for (let i = 0; i < 5; i++) {
      if (i < rating) {
        stars.push(<MdOutlineStar key={i} className="text-sky-500 text-[18px]" />)
      } else {
        stars.push(<MdOutlineStar key={i} className="text-gray-300 text-[18px]" />)
      }
    }
    return stars
  }

  return (
    <div className="py-6 sm:py-12 block lg:py-0">
      <div className="bg-white rounded-xl p-6 mx-auto">
        {/* Title and Overall Ratings Section */}
        <div className="flex gap-5 items-center flex-wrap">
{datawork ? (
          <div dangerouslySetInnerHTML={htmlContent(datawork)} />
         ):<h2 className="text-homeblack font-semibold">Our Ratings on Upwork</h2>

}

                           
          <div className="flex justify-start items-center">
            <p className="text-[28px] font-semibold text-homeblack">5.0</p>
            <div className="flex text-sky-500 text-[20px]">{renderStars(5)}</div>
          </div>
        </div>
          <p className="text-[16px] text-sky-500">800+ reviews in Agency</p>

        {/* Customer Reviews Section */}
        <div className="mt-5">
          <div className="mt-5">
            <div
              ref={scrollRef}
              className="overflow-x-auto scrollbar-hide scroll-smooth py-2"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              <div className="flex gap-4 snap-x snap-mandatory">
                {upworkData?.map((review: any, index: number) => (
                  <div
                    key={index}
                    className="w-full sm:w-[calc((100%-16px)/2)] lg:w-[calc((100%-32px)/3)] shrink-0 snap-start"
                  >
                    <div className="flex flex-col gap-3 relative border-2 w-full border-sky-200 p-4 sm:p-5 h-[280px] hover:shadow-lg transition-all duration-300 rounded-lg bg-white">
                      <div className="flex justify-between items-center flex-wrap gap-1">
                        <div className="flex justify-start items-center">
                          <p className="text-[18px] font-semibold text-homeblack mr-1">5.0</p>
                          <div className="flex text-sky-500 text-[16px]">{renderStars(5)}</div>
                        </div>
                        <div className="flex items-center gap-1">
                          <RiVerifiedBadgeLine className="text-sky-500 shrink-0 text-[14px]" />
                          <p className="text-[11px] text-homeblack whitespace-nowrap">Verified Review</p>
                        </div>
                      </div>
                      <div className="py-2 text-[13px] rounded-lg text-homegrey flex-1 overflow-hidden">
                        <div className="line-clamp-4">&apos;{review?.review}&apos;</div>
                      </div>
                      <div className="flex items-center gap-2 mt-auto">
                        <div className="flex justify-center items-center bg-sky-100 rounded-full min-w-[38px] h-[38px] shrink-0">
                          <CiUser className="text-[22px] text-sky-600" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[12px] font-medium text-homeblack">Upwork Client</p>
                          <p className="text-[11px] text-homegrey line-clamp-1">{review?.project}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UpworkReviews
