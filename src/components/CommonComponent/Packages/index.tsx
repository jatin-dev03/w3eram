"use client";
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { GoArrowUpRight } from 'react-icons/go';
import { normalizeUrl, isExternalUrl } from '@/util/url';

const Packages = ({props}:any) => {
// Destructure apidata from the context
    const [data, setdata] = useState({first:'',second:''})
    const ctaClasses =
        'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300'
    function splitStringByLastWords(text:any, numOfWords:number) {
        const words = text.split(' '); // Split the string by spaces to get individual words
        
        if (numOfWords >= words.length) {
            return { first: '', second: text };
        }
        
        const splitIndex = words.length - numOfWords;
        const firstPart = words.slice(0, splitIndex).join(' ');
        const secondPart = words.slice(splitIndex).join(' ');
        
        return { first: firstPart, second: secondPart };
    }
      
      useEffect(() => {
        const result = splitStringByLastWords(' Our Search Marketing Packages', 3);
        setdata(result);
    }, []);
    // Effect to control body scroll
    return (
        <div className='w-full bg-lightblue  py-12 lg:py-16'>
            <div className='w-full xl:w-[95%]  2xl:w-[80%] mx-auto px-4'>
                <h2 className=' capitalize text-center text-homeblack lg:text-left font-bold'>{data.first}
                     <span className='text-pink'> {data.second}</span></h2>
            </div>
            <div className="flex flex-wrap lg:flex-nowrap mt-10 justify-center gap-5 items-center px-4  w-full xl:w-[95%]  2xl:w-[80%] mx-auto">
                {props?.map((elem: any, i:number) => {
                    const url = normalizeUrl(elem?.slug);
                    return (
                    <div key={i} className='rounded-xl items-center 
                    sm:items-start text-center sm:text-left px-4 2xl:px-8 py-8 
                     w-[97%] sm:w-[45%] lg:w-[24%]
                     h-[357px] flex flex-col  gap-2 justify-between bg-white duration-300 ease-in-out hover:shadow-xl'>
                        <div className='p-4 size-[72px] flex justify-center items-center rounded-lg bg-lightblue'>
                            <Image
                                src={elem.icon}
                                alt={elem?.icon_alt}
                                height={54}
                                width={50}
                                loading='lazy'
                                className={''}
                            />
                        </div>
                        <p className=' text-[20px] md:text-[26px] font-medium text-homeblack leading-[31px]'>{elem.title}</p>
                        <p className='text-[16px] lg:text-[18px] text-homegrey leading-[22px]'>
                            {elem?.description}</p>
                        <div>
                            {url ? (
                                isExternalUrl(url) ? (
                                    <a href={url} target="_blank" rel="noopener noreferrer" className={ctaClasses}>
                                        <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                            <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                                        </span>
                                        <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                            Know More
                                        </span>
                                    </a>
                                ) : (
                                    <Link href={url} className={ctaClasses}>
                                        <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                                            <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                                        </span>
                                        <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                                            Know More
                                        </span>
                                    </Link>
                                )
                            ) : null}
                        </div>
                    </div>
                );})}
            </div>

        </div>
    );
};
export default Packages;
