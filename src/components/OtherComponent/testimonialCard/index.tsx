'use client'
import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { TiStar } from 'react-icons/ti';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa';

const TestimonialCard = ({ props }: any) => {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 3;
  const totalPages = Math.ceil(props?.length / itemsPerPage);
  const [isloading, setisloading] = useState(true)
  const handlePrevious = () => {
    setisloading(true);

    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };
  const handleNext = () => {
    setisloading(true);

    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };
  const currentItems = props?.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);
  const resetLoading = () => {
    setTimeout(() => {
      setisloading(false);
    }, 500);
  };
  useEffect(() => {
    resetLoading()
  }, [isloading])
  return (
    <div className='w-full bg-white  py-12'>
      <h2 className='text-[38px] font-bold text-homeblack text-center'>Testimonials</h2>
      <div className='xl:w-[95%]  items-center  justify-center mx-auto 2xl:w-[80%]  mt-8 flex '>
        {
          isloading ? <div className='loader'>
          </div> :

            <div className='mx-auto flex gap-6 flex-wrap justify-center'>
              {currentItems?.map((item: any, index: number) => (
                <div key={index} className='md:w-[45%]  flex flex-col justify-start w-[95%] lg:w-[31%] rounded-lg border-2 border-lightblue p-6'>
                  <div className='flex justify-between mb-4 items-center'>
                    <div className='flex gap-2 items-center'>
                      <div className='flex justify-center border-lightblue border-2 items-center w-[53px] h-[53px] rounded-full'>
                        {
                          item?.image &&
                          <Image
                            src={item?.image
                            }
                            height={63}
                            width={63}
                            alt={item?.image_alt}
                            className='rounded-full'
                          />
                        }
                        {
                          !item?.image &&
                          // <CiUser className=' text-blue font-bold text-[30px]' />
                          <Image
                            src='/images/testimonial-user.svg'
                            height={63}
                            width={63}
                            alt={item?.image_alt}
                            className='rounded-full'
                          />
                        }
                      </div>
                      <div>
                        <p className=' font-medium text-homeblack'>{item.client_name}</p>
                        <p className='text-homeblack'>{item.date}</p>
                      </div>
                    </div>
                    <div className='flex text-blue '>
                      {Array.from({ length: item.rating }, (_, i) => (
                        <TiStar key={i} />
                      ))}
                    </div>
                  </div>
                  <div className=' h-full flex flex-col justify-between'>
                    <Image
                      src={'/images/uppercoma.svg'}
                      height={13}
                      width={13}
                      alt="Upper Coma"
                    />
                    <div className='text-[18px] my-2 text-homegrey' dangerouslySetInnerHTML={{ __html: item.description }} />
                    <div className='w-full flex justify-end'>
                      <Image
                        src={'/images/lovercoma.svg'}
                        height={13}
                        width={13}
                        alt="Lower Coma"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
        }
      </div>
      <div className='flex justify-center'>
        <div className='flex justify-center mt-12 items-center gap-3'>
          <div
            className={`flex justify-center size-[45px] items-center rounded-full ${currentPage === 1 ? 'bg-pink text-white cursor-not-allowed' : 'bg-grey text-pink cursor-pointer'}`}
            onClick={handlePrevious}
          >
            <FaAngleLeft />
          </div>
          <div className='text-textGrey text-[18px]'>
            {currentPage} of {totalPages}
          </div>
          <div
            className={`flex justify-center size-[45px] items-center rounded-full ${currentPage === totalPages ? 'bg-pink text-white cursor-not-allowed' : 'bg-grey text-pink cursor-pointer'}`}
            onClick={handleNext}
          >
            <FaAngleRight />
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
