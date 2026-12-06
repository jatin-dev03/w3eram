import React, { useState } from 'react';
import Button from '@/components/CommonComponent/button';
import Image from 'next/image';
import styled from 'styled-components';
import Link from 'next/link';
import { motion } from 'framer-motion'; // Import Framer Motion

const Index = ({ props }: any) => {
  const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);

  // Function to handle service click
  const handleServiceClick = (index: number) => {
    setSelectedServiceIndex(index);
  };

  return (
    <div className="bg-white xl:w-[95%] 2xl:w-[80%] mx-auto px-6 py-12 lg:py-16">
      <h2 className="text-homeblack text-center md:text-left font-bold text-3xl lg:text-4xl">{props?.title}</h2>
      <p className="text-homegrey text-lg mt-3">{props?.subtitle}</p>
      <div className="my-8 flex flex-col md:flex-row items-start justify-between gap-10">
        <div className="flex flex-wrap justify-center  md:flex-col gap-6 md:w-[320px] lg:w-[300px]">
          {props?.card.map((elem: any, index: any) => (
            <motion.div
              key={index}
              onClick={() => handleServiceClick(index)}
              className={` w-fit md:w-full text-center text-homeblack py-3 p-3  border border-lightblue rounded-xl hover:shadow-xl transition-all cursor-pointer ${selectedServiceIndex === index ? 'bg-pink text-white' : 'bg-white'
                }`}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}>
              <h3 className='font-semibold! text-[16px]!'>{elem?.service_name||elem?.title}</h3>
            </motion.div>
          ))}
        </div>
        <motion.div
          className="bg-white duration-200 hover:shadow-2xl border border-slate-200 w-full md:w-[70%] px-3 py-6 md:p-8 rounded-lg"
          key={selectedServiceIndex} // Key ensures component re-renders when selected index changes
          initial={{ opacity: 0, y: 20, scale: 0.8 }} // Start with smaller scale (0.5)
          animate={{ opacity: 1, y: 0, scale: 1 }} // Animate to full size (scale: 1)
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex justify-center items-center mb-6">
            <Image
              src={props?.card[selectedServiceIndex]?.icon || ''}
              height={171}
              width={200}
              alt={props?.card[selectedServiceIndex]?.icon_alt}
            />
          </div>
          <StyledWrapper>
            <p
              className="text-[18px] leading-[24px] text-homegrey"
              dangerouslySetInnerHTML={{
                __html:
                  props?.card[selectedServiceIndex]?.description ||
                  'No description available.',
              }}
            />
          </StyledWrapper>
        </motion.div>
      </div>

      {/* Call to Action Button */}
      <div className="flex justify-center mt-8">
        <Button href="/our-client-list" content="Join Our Growing List of Partners   babab" />
      </div>
    </div>
  );
};

export default Index;

export const StyledWrapper = styled.div`
  ul {
    list-style: disc;
  }

  h1 {
    font-size: 32px !important;
    font-weight: 700;
    color: var(--homeblack) !important;
  }
  h2 {
    font-size: 26px !important;
  }
  h3 {
    font-size: 22px !important;
    font-weight: 500 !important;
  }
  h4 {
    font-size: 18px !important;
    font-weight: 500 !important;
  }
  h5 {
    font-size: 5rem !important;
    font-weight: 500 !important;
  }
  h6 {
    font-size: 0.875rem;
    font-weight: 400;
  }
  p {
    font-size: 17px;
    font-weight: 400;
    color: #535353;
    // text-align: justify;
  }
  ol,
  ul {
    padding-left: 1.5rem;
    list-style-type: disc;
    color: #535353;
  
    font-size: 17px !important;
  }

 ul li::marker {
  color: #1090d0;
font-size: 23px; 
}
  table {
    margin-top: 26px;
    margin-bottom: 26px;
    color: #535353;
    width: 100%;
  }
  td {
    padding: 15px;
    color: #535353;
  }
  a {
    color: #ef1649;
    font-weight: 500;
  }
`;
