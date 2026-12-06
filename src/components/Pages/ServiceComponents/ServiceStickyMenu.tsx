"use client";

import { service_menu1 } from "@/Data/service_menu";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  serviceMenu?: any[];
  slug: string;
};

const ServiceStickyMenu = ({ serviceMenu, slug }: Props) => {
  const menuRef = useRef<HTMLUListElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  useEffect(() => {
    const element = menuRef.current;
    if (!element) return;

    const checkScroll = () => {
      const { scrollLeft, scrollWidth, clientWidth } = element;
      const nextCanScrollLeft = scrollLeft > 0;
      const nextCanScrollRight = scrollLeft < scrollWidth - clientWidth - 1;

      setCanScrollLeft((prev) =>
        prev === nextCanScrollLeft ? prev : nextCanScrollLeft
      );
      setCanScrollRight((prev) =>
        prev === nextCanScrollRight ? prev : nextCanScrollRight
      );
    };

    checkScroll();
    element.addEventListener("scroll", checkScroll, { passive: true });
    window.addEventListener("resize", checkScroll, { passive: true });

    return () => {
      element.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
    };
  }, []);

  const scrollMenu = (direction: "left" | "right") => {
    menuRef.current?.scrollBy({
      left: direction === "left" ? -250 : 250,
      behavior: "smooth",
    });
  };

  const primaryMenu = serviceMenu?.[0]?.card || [];
  const fallbackMenu = service_menu1?.card || [];
  const menuItems = primaryMenu.length > 0 ? primaryMenu : fallbackMenu;

  if (!menuItems.length) {
    return null;
  }

  return (
    <div className="top-16 sticky z-50 w-fit max-w-[95%] lg:max-w-[75%] mx-auto my-3 sm:my-6">
      {canScrollLeft && (
        <button
          onClick={() => scrollMenu("left")}
          className={`absolute left-0 top-1/2 -translate-y-1/2 bg-pinkdarker text-white shadow-md p-2 rounded-full z-50 hidden sm:block ${
            !canScrollLeft ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={!canScrollLeft}
        >
          <ChevronLeft size={24} />
        </button>
      )}
      
      <div className="bg-white text-homeblack sticky hidden sm:flex top-16 z-40 shadow-sm p-4 lg:px-10 rounded-full overflow-hidden">
        <ul
          ref={menuRef}
          className="flex gap-6 mx-5 w-full overflow-x-auto scroll-smooth whitespace-nowrap no-scrollbar"
          style={{ scrollbarWidth: "none" }}
        >
          {menuItems.map((section: any, index: number) => {
            const isHiddenGlossaryItem =
              primaryMenu.length === 0 &&
              section?.title === "Testimonials" &&
              slug === "seo/glossary";

            if (isHiddenGlossaryItem) {
              return null;
            }

            return (
              <li key={section?.section_choice ?? index} className="list-none">
                <a
                  href={`#${section?.section_choice}`}
                  className="relative cursor-pointer font-medium transition-colors duration-300 group hover:text-pink"
                >
                  {section?.title}
                  <span className="absolute left-0 -bottom-1 bg-pink h-[2px] transition-all duration-300 w-0 group-hover:w-full"></span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
      {canScrollRight && (
        <button
          onClick={() => scrollMenu("right")}
          className={`absolute right-0 top-1/2 -translate-y-1/2 bg-pinkdarker text-white shadow-md p-2 rounded-full z-50 hidden sm:block ${
            !canScrollRight ? "opacity-50 cursor-not-allowed" : ""
          }`}
          disabled={!canScrollRight}
        >
          <ChevronRight size={24} />
        </button>
      )}
    </div>
  );
};

export default ServiceStickyMenu;
