'use client'
import React, { useState } from 'react';
import Image from 'next/image';
import Button from '@/components/CommonComponent/button';
import Link from 'next/link';

const CaseStudy = ({ props}:any) => {
  // console.log('case study content is ********** ',props)
  const [selectedCategory, setSelectedCategory] = useState('All'); 
  const categories = ['All', ...props?.case_study.map((item: any) => item?.title) || []];
  const filteredStudies = selectedCategory === 'All'
    ? props?.case_study.flatMap((category: any) => category?.card)
    : props?.case_study.find((category: any) => category?.title === selectedCategory)?.card || [];
  return (
    <div className='w-full py-12'>
      <div className='px-6 xl:px-0 xl:w-[95%]  2xl:w-[80%] mx-auto'>
        <h2 className='text-[38px] font-bold text-center'>Case Study</h2>
        <div className='flex gap-2 text-homeblack justify-center items-center my-4 mb-10'>
          {categories?.map((category:any ,index:number) => (
            <button
              key={index}
              className={`px-5 text-[20px] font-semibold py-1 border-b-2
                ${selectedCategory === category 
                  ? 'text-pink border-pink' 
                  : 'text-homeblack border-white' 
                } 
                hover:text-pink hover:border-pink`}
              onClick={() => setSelectedCategory(category)} >
              {category}
            </button>
          ))}
        </div>
        {/* Step 5: Render filtered case studies */}
        <div className='flex flex-wrap gap-8 justify-center'>
          {filteredStudies?.map((study: any ,index:number) => (
            <div
              key={index} // Adding a key prop to each case study
              className='w-[455px] sm:max-w-[45%] rounded-xl md:max-w-[31%] group relative'
            >
              <div className='w-full  border-2 border-lightblue h-[301px] rounded-xl relative overflow-hidden'>
                <Image
                  src={study?.image} // Use the actual image URL from the study data
                  height={301}
                  width={455}
                  alt={study?.image_alt} // Adding alt text for accessibility
                  className='rounded-xl w-full h-full'
                />
                <div className='w-full h-full bg-white/30 absolute rounded-xl top-0 left-0 flex items-center justify-center transition-opacity duration-300 opacity-0 group-hover:opacity-100'>
                  <div className='absolute translate-y-100 transition-transform duration-300 transform translate-y-full group-hover:translate-y-0'>
                    <Button href={`/portfolio/case-studies/${study?.slug}`} content={"View More"} />
                  </div>
                </div>
              </div>
              <div>
                <p className='text-center text-[22px] mt-3 uppercase font-semibold'>{study?.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CaseStudy;
