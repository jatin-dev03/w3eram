import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { GoArrowUpRight } from 'react-icons/go'

const index = ({props}:any) => {
    const ctaClasses =
        'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300'

    return (
        <div className='w-full py-12 lg:py-16'>
            <div className='xl:w-[95%]  2xl:w-[75%] px-4 xl:px-2 mx-auto'>
                <div className='md:w-1/2 text-center lg:leading-[45px] mx-auto'>
                    <h2 className='text-homeblack text-[28px] font-bold lg:text-[38px]'>{props?.title}</h2>
                </div>
                <div className='flex justify-center mb-12 mt-12 gap-5 flex-wrap'>
                    {
                        props?.card.map((elem: any, i:number) => (
                            <div key={i} className=' flex flex-col gap-10 sm:w-[80%] md:w-[48%] bg-white rounded-xl hover:shadow-xl border border-lightblue p-4'>
                                <div className="bg-lightblue items-center justify-center flex flex-col md:flex-row gap-6 p-5 rounded-xl">
  <div className="flex justify-center md:justify-start">
    <Image 
      src={elem?.image} 
      height={107} 
      width={132} 
      alt={elem?.image_alt} 
      loading='lazy'
      className="mx-auto md:mx-0" 
    />
  </div>
  <p className="text-[20px] lg:text-[26px] text-center md:text-left pr-0 md:pr-4 text-homeblack leading-[31px] font-semibold">
    {elem?.title}
  </p>
</div>

                                <div className=" ">
                                    <p className=' text-[16px] lg:text-[18px] text-homegrey'>
                                      {elem?.description}
                                         </p>
                                </div>
                            </div>
                        ))
                    }
                </div>
                <div className='flex  justify-center'>
                    <Link href={`/get-a-free-quote`} target="_blank" rel="noopener noreferrer" className={ctaClasses}>
                        <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                            <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
                        </span>
                        <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                            Learn More
                        </span>
                    </Link>
                </div>
            </div>

        </div>
    )
}

export default index
