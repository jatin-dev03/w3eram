"use client";
import React, { useState } from "react";
import Image from "next/image";
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { GoArrowUpRight } from "react-icons/go";

const CaseStudy = ({ provenResult }: any) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const ctaClasses =
        "text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300";

    
    function splitStringByLastWords(text: any, numOfWords: number) {
        const words = text.split(" ");

        if (numOfWords >= words.length) {
            return { first: "", second: text };
        }

        const splitIndex = words.length - numOfWords;
        const firstPart = words.slice(0, splitIndex).join(" ");
        const secondPart = words.slice(splitIndex).join(" ");

        return { first: firstPart, second: secondPart };
    }

    const data = splitStringByLastWords(" Our Proven Results", 2);

    const handlePrev = () => {
        setActiveIndex((prev) =>
            prev === 0 ? provenResult.length - 1 : prev - 1
        );
    };

    const handleNext = () => {
        setActiveIndex((prev) =>
            prev === provenResult.length - 1 ? 0 : prev + 1
        );
    };

    return (
        <div className="w-full bg-white py-8 md:py-20">
            <div className="w-full mx-auto p-4 md:p-16 border-2 border-slate-100 rounded-3xl xl:w-[82%]">
                <div>
                    <h2 className=" text-center lg:text-left text-homeblack font-bold">
                        {data.first} <span className="text-pink">{data.second}</span>
                    </h2>
                </div>
                <div className="flex flex-col md:flex-row mt-5 justify-between items-center w-full md:gap-16">
                    {/* LEFT TEXT SECTION */}
                    <div className="lg:w-[40%]">
                        {provenResult && provenResult[activeIndex] && (
                            <div className="mb-10">
                                <div className="flex justify-center lg:justify-start gap-2">
                                    <div
                                        onClick={handlePrev}
                                        className=" rounded-2xl text-pink bg-lightpink p-5 flex justify-center items-center text-[24px] cursor-pointer transition duration-300"
                                    >
                                        <FaArrowLeftLong className="text-pink" />
                                    </div>
                                    <div className="border-2 flex justify-center items-center border-lightpink rounded-2xl p-2 px-7">
                                        <h3 className=" text-[20px] md:text-[24px] lg:text-[28px] font-semibold text-black">
                                            {provenResult[activeIndex].title}
                                        </h3>
                                    </div>
                                    <div
                                        onClick={handleNext}
                                        className=" flex bg-lightpink text-pink p-5 rounded-2xl justify-center items-center text-[24px] cursor-pointer transition duration-300"
                                    >
                                        <FaArrowRightLong />
                                    </div>
                                </div>
                                <p className="text-[18px] lg:text-[24px] mt-4 text-center lg:text-left font-medium text-homegrey">
                                    {provenResult[activeIndex].subtitle}
                                </p>
                                <div
                                    className=" text-[16px] lg:text-[18px] mt-4 text-center lg:text-left leading-tight text-homegrey"
                                    dangerouslySetInnerHTML={{
                                        __html: provenResult[activeIndex].description,
                                    }}
                                />
                                <div className="mt-6 p-5 bg-lightblue flex flex-col mx-auto lg:mx-0 w-fit rounded-2xl mb-4 md:mb-8">
                                    <p className=" font-bold text-homeblack">Results</p>
                                    <div className="flex gap-10">
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: provenResult[activeIndex].app_download,
                                            }}
                                        />
                                        <div
                                            dangerouslySetInnerHTML={{
                                                __html: provenResult[activeIndex].new_users,
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className="flex justify-center lg:justify-start">
                                    <Link
                                        href={provenResult[activeIndex].slug}
                                        className={ctaClasses}
                                    >
                                        <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                            <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                                        </span>
                                        <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                            Know More
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* RIGHT IMAGE SECTION */}
                    <div className="relative hidden lg:block md:w-[60%] overflow-hidden min-h-[507px]">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, y: 50 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -50 }}
                                transition={{ duration: 0.23, ease: "easeInOut" }}
                                className="absolute inset-0 flex justify-center"
                            >
                                <Image
                                    src={provenResult[activeIndex]?.image}
                                    alt={provenResult[activeIndex]?.image_alt}
                                    height={507}
                                    width={829}
                                    className="w-[500px] xl:w-[829px] h-full rounded-lg object-contain"
                                />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CaseStudy;
