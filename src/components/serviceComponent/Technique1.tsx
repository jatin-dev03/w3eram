"use client"

import Image from 'next/image';
import styled from 'styled-components';
import Link from 'next/link';
import { motion } from 'framer-motion'; // Import Framer Motion
import { FaMinus } from 'react-icons/fa';
import { GoArrowUpRight } from 'react-icons/go';
import { GoPlus } from 'react-icons/go';
import ServiceAccordion from './service-accordion';
import { htmlContent } from '@/util/html';
const Index = ({ props }: any) => {
  // const [selectedServiceIndex, setSelectedServiceIndex] = useState(0);
  // // Function to handle service click
  // const handleServiceClick = (index: number) => {
  //   setSelectedServiceIndex(index);
  // };
  const ctaClasses =
    "text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300";

  return (
    <div className="bg-white xl:w-[95%] 2xl:w-[80%] mx-auto px-6 py-10 lg:py-10">
      <h2 className="text-homeblack text-center md:text-left font-bold text-3xl lg:text-4xl" >{props?.title}</h2>
      <StyledWrapper>
        <div className="text-homeblack  mt-3" dangerouslySetInnerHTML={htmlContent(props?.subtitle)} />
        <ServiceAccordion card={props.card} />
      </StyledWrapper>

      {/* Call to Action Button */}
      <div className="flex justify-center mt-8">
        <Link href="/get-a-free-quote" target="_blank" rel="noopener noreferrer" className={ctaClasses}>
          <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
            <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
          </span>
          <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
            Get a Proposal
          </span>
        </Link>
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
  // p {
  //   font-size: 17px;
  //   font-weight: 400;
  //   color: #535353;
  //   // text-align: justify;
  // }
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
   /* Default text color */
   /* Default font weight */
  text-decoration: underline; /* Underline the link */
  text-decoration-color: #1090d0; /* Set default underline color to blue */
  text-decoration-thickness: 2px; /* Set the thickness of the underline to 2px */
  text-underline-offset: 3px;
  text-underline-offset: 5px; /* Optional: adjust the distance of the underline from the text */
}
a:hover {
  text-decoration-color: #EF1649; /* Change underline color to pink on hover */
}
`;
