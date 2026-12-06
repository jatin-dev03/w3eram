"use client"

import Image from "next/image"
import { usePathname } from "next/navigation"
import { memo, useEffect, useState, useCallback, useMemo, useRef } from "react"
import useEmblaCarousel from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { useCarouselActivity, useCarouselReady } from "@/hooks/use-carousel-activity"

const EMPLOYEE_FALLBACK_IMAGE = "/images/testimonial-user.svg"

// Grouping and card widths only change at these breakpoints. Keeping the
// initial mobile bucket also avoids rerendering every card after mobile mount.
const getLayoutBreakpoint = (width: number) =>
    width >= 1500 ? 1500 : width >= 1280 ? 1280 : width >= 1024 ? 1024 : width >= 768 ? 768 : width >= 640 ? 640 : 0

interface Employee {
    id: number
    name: string
    designation: string
    image: string
    image_alt: string
    is_featured: boolean
    is_publish: boolean
    icon: string
}

interface EmpSliderProps {
    emp_data: Employee[]
}

interface EmployeeImageProps {
    employee: Employee
}

const EmployeeImage = ({ employee }: EmployeeImageProps) => {
    // The CMS URL is the source of truth; no per-employee local substitutions.
    // The parent keys this component by employee.image so a changed URL also
    // resets a previous loading/error state.
    const [imageSrc, setImageSrc] = useState(employee.image || EMPLOYEE_FALLBACK_IMAGE)
    const [isLoading, setIsLoading] = useState(true)
    const imageRef = useRef<HTMLImageElement>(null)

    // Next/Image handles cached images too; the ref also covers a cached load
    // that completes before React attaches the event handler.
    useEffect(() => {
        if (imageRef.current?.complete && imageRef.current.naturalWidth > 0) {
            setIsLoading(false)
        }
    }, [imageSrc])

    return (
        <>
            {isLoading && (
                <div className="absolute inset-0 flex items-center justify-center rounded-full bg-[#eef4f7]">
                    <span className="employee-image-spinner h-9 w-9 animate-spin rounded-full border-4 border-blue/25 border-t-blue" />
                </div>
            )}
            <Image
                ref={imageRef}
                key={imageSrc}
                src={imageSrc}
                // Portraits render at at most 208px. Fixed intrinsic dimensions
                // generate density candidates instead of 16 widths up to 3840px
                // for every profile. CSS keeps the existing responsive frame.
                width={208}
                height={208}
                alt={`Profile image of ${employee.image_alt || employee.name}`}
                className={`absolute inset-0 h-full w-full object-contain group-hover:scale-105 transition-[transform,opacity] duration-200 ease-in-out ${isLoading ? "opacity-0" : "opacity-100"}`}
                loading="lazy"
                onLoad={() => setIsLoading(false)}
                onError={() => {
                    if (imageSrc !== EMPLOYEE_FALLBACK_IMAGE) {
                        setImageSrc(EMPLOYEE_FALLBACK_IMAGE)
                        setIsLoading(true)
                        return
                    }

                    setIsLoading(false)
                }}
            />
        </>
    )
}

const EmployeeCard = memo(function EmployeeCard({ employee, index }: EmployeeImageProps & { index: number }) {
    return (
        <div
            className="employee-card flex flex-col outer-container items-center justify-center text-center w-40 sm:w-48 md:w-56 xl:w-[260px]"
            style={{ animationDelay: `${index * 0.1}s` }}
        >
            <div
                className="relative z-20 flex items-end justify-center rounded-full w-32 h-32 sm:w-40 sm:h-40 md:w-48 md:h-48 xl:w-52 xl:h-52
                          bg-black/20 hover:bg-[#D4ECF7]
                          group transition-all duration-300 ease-in-out overflow-visible mb-4"
            >
                <div className="employee-portrait-clip absolute grayscale hover:grayscale-0 inset-0 rounded-full
                                                  overflow-hidden top-2 group-hover:top-0 transition-all duration-200 ease-in-out">
                    <EmployeeImage key={employee.image} employee={employee} />
                </div>
                <div
                    className="absolute border-white border-4 z-9999 fade-in w-[50px] h-[50px] sm:w-[55px] sm:h-[55px] right-5 flex items-center justify-center rounded-full bg-blue text-white text-xl font-semibold"
                >
                    <Image
                        src={employee?.icon || "/images/Vector (1).png"}
                        alt="chevron icon"
                        width={25}
                        height={25}
                    />
                </div>
            </div>
            <p className="text-sm sm:text-base font-bold text-center">{employee.name}</p>
            <p className="text-xs sm:text-sm text-homegrey text-center">{employee.designation}</p>
        </div>
    )
})

const EmpSlider = ({ emp_data }: EmpSliderProps) => {
    const [layoutBreakpoint, setLayoutBreakpoint] = useState(0)
    const [activeSlideHeight, setActiveSlideHeight] = useState<number | null>(null)
    const [activeSlide, setActiveSlide] = useState(0)
    const slideRefs = useRef<(HTMLDivElement | null)[]>([])
    const { setElement, ready } = useCarouselReady()
    const autoplay = useRef(Autoplay({ delay: 4000, stopOnInteraction: false, playOnInit: false }))
    const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, active: ready }, [autoplay.current])
    const viewportRef = useCallback((node: HTMLDivElement | null) => {
        setElement(node)
        emblaRef(ready ? node : null)
    }, [setElement, emblaRef, ready])
    useCarouselActivity(emblaApi, ready)

    const pathname = usePathname()

    useEffect(() => {
        const handleResize = () => {
            const nextBreakpoint = getLayoutBreakpoint(window.innerWidth)
            setLayoutBreakpoint((prev) => (prev === nextBreakpoint ? prev : nextBreakpoint))
        }
        handleResize()
        window.addEventListener("resize", handleResize, { passive: true })
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    const itemsPerRow =
        layoutBreakpoint < 640 ? 2 : layoutBreakpoint < 1024 ? 3 : layoutBreakpoint < 1500 ? 4 : 5
    const rowsPerSlide = layoutBreakpoint < 640 ? 1 : 2
    const itemsPerSlide = itemsPerRow * rowsPerSlide

    const featuredData = useMemo(() =>
        pathname === "/"
            ? (emp_data || []).filter((emp) => emp.is_featured)
            : (emp_data || []), [emp_data, pathname])

    const slides = useMemo(() => {
        const grouped: Employee[][] = []
        for (let i = 0; i < featuredData.length; i += itemsPerSlide) {
            grouped.push(featuredData.slice(i, i + itemsPerSlide))
        }
        return grouped
    }, [featuredData, itemsPerSlide])

    useEffect(() => {
        if (!emblaApi || !ready) return
        let frame = 0

        const updateSlideHeight = () => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(() => {
                const selectedIndex = emblaApi.selectedScrollSnap()
                const selectedSlide = slideRefs.current[selectedIndex]
                setActiveSlide(selectedIndex)
                if (selectedSlide) setActiveSlideHeight(selectedSlide.scrollHeight)
            })
        }

        updateSlideHeight()
        emblaApi.on("select", updateSlideHeight)
        emblaApi.on("reInit", updateSlideHeight)
        window.addEventListener("resize", updateSlideHeight)

        return () => {
            cancelAnimationFrame(frame)
            emblaApi.off("select", updateSlideHeight)
            emblaApi.off("reInit", updateSlideHeight)
            window.removeEventListener("resize", updateSlideHeight)
        }
    }, [emblaApi, ready, slides.length, layoutBreakpoint])

    const getSlideColumns = (employeeCount: number) => {
        if (rowsPerSlide === 1 || employeeCount <= itemsPerRow) {
            return Math.min(employeeCount, itemsPerRow)
        }

        return Math.min(itemsPerRow, Math.ceil(employeeCount / rowsPerSlide))
    }

    const employeeCardWidth = layoutBreakpoint >= 1280 ? 260 : layoutBreakpoint >= 768 ? 224 : layoutBreakpoint >= 640 ? 192 : 160
    const employeeGap = 16

    return (
        <div className="w-full overflow-hidden px-4 sm:px-6">
            {/* Embla Wrapper */}
            <div className="relative">
                {/* Viewport */}
                <div
                    className="overflow-hidden px-4 w-full xl:w-[95%] 2xl:w-[85%] mx-auto transition-[height] duration-300 ease-in-out"
                    ref={viewportRef}
                    data-employee-carousel
                    style={activeSlideHeight ? { height: `${activeSlideHeight}px` } : undefined}
                >
                    {/* Container */}
                    <div className="flex items-start">
                        {slides.map((slide, slideIndex) => {
                            const slideColumns = getSlideColumns(slide.length)
                            const slideMaxWidth = (slideColumns * employeeCardWidth) + ((slideColumns - 1) * employeeGap)

                            return (
                                <div
                                    key={slideIndex}
                                    ref={(node) => {
                                        slideRefs.current[slideIndex] = node
                                    }}
                                    className="flex-[0_0_100%] min-w-0"
                                    data-active-slide={slideIndex === activeSlide}
                                >
                                    <div
                                        className="flex flex-wrap justify-center gap-4 mx-auto w-full"
                                        style={{
                                            maxWidth: `${slideMaxWidth}px`,
                                        }}
                                    >
                                        {slide.map((employee, index) => (
                                            <EmployeeCard key={employee.id} employee={employee} index={index} />
                                        ))}
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default EmpSlider
