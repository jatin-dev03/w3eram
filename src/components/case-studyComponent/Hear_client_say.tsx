"use client";
import React, { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";

interface Card {
  id: number;
  category_name: string;
  image: string;
  image_alt: string;
  name: string;
  designation: string;
  rating: string;
  post_date: string;
  title: string;
  description: string;
}

interface Category {
  id: number;
  name: string;
  status: boolean;
  card: Card[];
}

function Hear_client_say({ props }: { props: { category: Category[] } }) {
  const [selectedCategoryIndex, setSelectedCategoryIndex] = useState(0);
  const categories = props.category;
  const selectedCards = categories[selectedCategoryIndex]?.card || [];

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
  });

  // Autoplay
  const autoplayRef = useRef<NodeJS.Timeout | null>(null);
  const autoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current);
    autoplayRef.current = setInterval(() => {
      emblaApi?.scrollNext();
    }, 3000);
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    autoplay();
    return () => {
      if (autoplayRef.current) clearInterval(autoplayRef.current);
    };
  }, [emblaApi, autoplay]);

  const handleTabClick = (index: number) => {
    setSelectedCategoryIndex(index);
  };

  const renderStars = (rating: number) => {
    const fullStars = Math.floor(rating);
    const halfStar = rating % 1 >= 0.5;
    return (
      <>
        {"★".repeat(fullStars)}
        {halfStar && "½"}
      </>
    );
  };

  return (
    <div className="px-4 md:px-8 xl:px-16 pb-12 max-w-(--breakpoint-2xl) mx-auto">
      <h2 className="text-2xl md:text-4xl font-bold text-center text-homeblack">
        Hear What Our Clients Say
      </h2>
      <p className="text-center text-homegrey mt-2">
        Choose a category to see experiences that matter most to you.
      </p>

      {/* Category Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-4 mt-6">
        {categories.map((category, index) => (
          <button
            key={category.id}
            onClick={() => handleTabClick(index)}
            className={`text-sm md:text-base px-4 py-2 rounded-full border ${
              selectedCategoryIndex === index
                ? " text-[#1090D1] border-[#1090D1]"
                : "bg-white text-gray-700 border-gray-300"
            } transition-all duration-200`}
            aria-label={`Show ${category.name} reviews`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Embla Slider */}
      <div className="my-8">
        {selectedCards.length > 0 ? (
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {selectedCards.map((card) => (
                <div
                  key={card?.id}
                  className="px-2 flex-[0_0_100%] sm:flex-[0_0_50%] xl:flex-[0_0_33.333%] h-full"
                >
                  <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-lg transition-all duration-300 flex h-full sm:min-h-96 my-4">
                    {card?.image ? (
                      <div className="shrink-0 mr-4">
                        <Image
                          src={card.image}
                          alt={card.image_alt || "Client image"}
                          width={80}
                          height={80}
                          className="rounded-full object-cover w-16 h-16 md:w-[4.2rem] md:h-[4.2rem]"
                        />
                      </div>
                    ) : (
                      <div className="shrink-0 mr-4 flex items-center justify-center rounded-full bg-gray-200 w-16 h-16 md:w-12 md:h-12">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          className="w-8 h-8 text-blue"
                        >
                          <path
                            fillRule="evenodd"
                            d="M7.5 6a4.5 4.5 0 119 0 4.5 4.5 0 01-9 0zM3.751 20.105a8.25 8.25 0 0116.498 0 .75.75 0 01-.437.695A18.683 18.683 0 0112 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 01-.437-.695z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    )}

                    <div className="flex flex-col grow">
                      <div className="mb-2">
                        <h4 className="font-semibold text-homeblack">
                          {card?.name}
                        </h4>
                        <p className="text-sm text-homegrey">
                          {card?.designation}
                        </p>
                      </div>

                      <div className="flex items-center text-[#1090D1] text-[1rem] mb-2">
                        {renderStars(parseFloat(card?.rating))}
                        <span className="text-gray-800 ml-1">
                          {parseFloat(card?.rating).toFixed(1)}/5.0
                        </span>
                        <span className="text-gray-800 ml-3 text-xs whitespace-nowrap">
                          {new Date(card?.post_date).toLocaleDateString(
                            "en-US",
                            {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            }
                          )}
                        </span>
                      </div>

                      <h5 className="font-bold text-homeblack text-base md:text-lg mb-2">
                        {card?.title}
                      </h5>
                      <p className="text-sm text-homegrey">
                        {card?.description?.replace(/\\"/g, '"')}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center text-gray-400 col-span-full">
            No reviews available in this category.
          </p>
        )}
      </div>
    </div>
  );
}

export default Hear_client_say;
