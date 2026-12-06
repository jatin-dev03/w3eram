"use client";
import React, { useEffect, useState } from 'react';

import Revenue from "@/components/CommonComponent/revenue";

import { FaArrowRightLong } from 'react-icons/fa6';
import Link from 'next/link'; // Updated import
import Button from '@/components/CommonComponent/button'
import CommonBanner from '@/components/CommonComponent/Common-Banner'
import { usePathname } from 'next/navigation';
import axios from 'axios';
import Image from 'next/image';
import { StyledWrapper } from '@/components/Styled'
import Data from '@/components/Json/Data.json'



const Main = ({ data }: any) => {
  // const { apidata } = Useapi();
  // const [quicklinks, setquicklinks] = useState<any>()

  const [hoveredCardIndex, setHoveredCardIndex] = useState<number | null>(null);
  const pathname = usePathname();
  const segments = pathname!.replace(/\/$/, '').split('/');
  const lastsegment = segments.pop();


  //   try {
  //       const response = await axios.get(`${BASE_URL}quick-link/seo-by-industry/`);
  //       console.log('quick links',(response.data.link_category
  //       ))
  //       setquicklinks(response.data.link_category);
  //   } catch (error: any) {
  //       console.log('quicklinks error', error);

  //   }
  // }

  // Loading State
  // if (!apidata) {
  //     return <Loader />;
  // }
  return (
    <div>
    
      <CommonBanner title={data?.banner_title || ''} description={data?.banner_description || ''}
        image={data?.image}
        image_alt={data?.image_alt}
        btntext={data?.link_text} btnlink={data?.link_url}
      />
      {

        data?.title && data?.image &&
        <div className='w-full xl:w-[95%]  2xl:w-[75%] mx-auto px-6 py-8'>
          <div className='w-full my-4 flex flex-wrap gap-4 '>
            {[{ id: 1 }].map((elem, index) => (
              <div
                key={data.id}
                className="relative rounded-lg w-[95%] sm:w-[45%] lg:w-[31%] h-[319px] flex group justify-center items-center overflow-hidden"
                onMouseEnter={() => setHoveredCardIndex(index)}
                onMouseLeave={() => setHoveredCardIndex(null)}
              >
                {/* Use the Next.js Image component */}
                <Image
                  src={data?.image || ''} // Fallback image if data.image is not available
                  alt={data?.image_alt || ''}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
                {hoveredCardIndex === index && (
                  <div
                    className="absolute bg-white/80 rounded-md px-6 py-6  w-[85%]  h-[180px]"
                  >
                    <p className="font-medium text-[20px]">{data?.title || ''}</p>
                    <div className="flex justify-between mt-4 gap-5 items-center">
                      <Link href={`${pathname}${data?.slug}`}>
                        <div className="w-[55px] h-[40px] rounded-md bg-pink text-[20px] text-white flex justify-center items-center font-bold">
                          <FaArrowRightLong />
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      }
      {/* <ClientSays props={apidata?.clients_say[0]} /> */}
      <div className='w-full bg-blue py-10 text-white  lg:py-16'>
        <div className=' md:w-[75%] mx-auto xl:w-[50%]'>
          <p className=' text-[28px] font-bold text-center lg:leading-[46px] lg:text-[38px]'>Get A Top Rank on Google Search Results,
            Qualified Leads and Increased Sales
          </p>
          <div className='flex flex-wrap mt-8 justify-center gap-4'>
            <Button href={'/get-a-free-quote'} content={'Get a Quote Now!'} />
            <Button href={'/get-a-free-strategy-review'} content={'Analyse your Website for Free!'} />
          </div>
        </div>
      </div>
      {
        // data?.contentsection1?.description &&
        <div className='w-full mx-auto xl:w-[95%]  2xl:w-[75%] flex flex-col gap-4 px-6 xl:px-2 py-12'>
          {/* {
                                    <div>
                                        {/* <p className='text-[ 28px] text-homeblack font-semibold lg:text-[38px]'>Affordable SEO Pricing Packages</p> */}
          <StyledWrapper>
            <div
              className="text-homegrey text-[18px]"
              dangerouslySetInnerHTML={{ __html: data?.content1?.description || '' }}
            />
          </StyledWrapper>
        </div>
      }
      <div className='bg-white mt-12 xl:w-[95%]  2xl:w-[75%] px-4 xl:px-0 mx-auto'>
        {/* <p className='text-homeblack text-[28px] text-center mb-8 font-bold lg:text-[38px]'>{data?.aboutservice?.title || ''}</p> */}
        <div className='flex justify-between lg:gap-16'>
          <div className=' hidden lg:block'>
            {
              // <Image src={data?.aboutservice?.image || ''} height={377} width={545} alt='' ></Image>
            }
          </div>
          <div className='w-full min-h-[377px]'>
            {/* <p className='text-homeblack text-[24px] font-semibold leading-[29px] '>
                                                {data?.aboutservice?.subtitle || ''}
                                            </p> */}
            <div  className='text-homegrey text-[18px] mt-4'
              dangerouslySetInnerHTML={{ __html: data?.content2?.description || '' }} />
          </div>
        </div>
      </div>
      <Revenue props={Data.revenue} cards={Data.revenue.cards} />
      {/* <Choose props={apidata?.why_choose[0]} />
            <Packages props={apidata?.our_package} />
            <Blogs props={apidata?.blog} /> */}
      {/* { quicklinks&&
                                <Quicklinks props={quicklinks } />
                            }   */}
      {/* <Footer /> */}
    </div>
  );
};

export default Main;
