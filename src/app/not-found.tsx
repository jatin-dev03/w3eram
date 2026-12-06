import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { GoArrowUpRight } from 'react-icons/go'

export const metadata = {
  title: "Page Not Found",
  robots: { index: false },
};

export const dynamic = 'force-static';

const Page = () => {
  return (
    <div data-page-type="error-or-not-found" className='w-full h-screen flex justify-center items-center bg-lightblue'>
      <div className='flex flex-col justify-center items-center max-h-[500px] xl:w-[95%]  2xl:w-[75%] px-6 mx-auto'>
        {/* Ensure the image path is correct */}
        <Link href={'/'}>
        <Image src='/images/loader.gif' height={500} width={500} alt='Loading Animation' />
        </Link>
        <p className='text-[48px] font-extrabold  text-center mt-6 drop-shadow-lg'>
          Page Not Found
        </p>
        <div className='mt-8 flex gap-4'>
          <Link href="/" className="text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300">
            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
              <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
            </span>
            <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
              Home
            </span>
          </Link>
          <Link href="/blog" className="text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300">
            <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
              <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
            </span>
            <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
              Blog
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Page;
