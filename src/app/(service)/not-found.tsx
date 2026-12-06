import React from 'react'
import Image from 'next/image'
import Button from '@/components/CommonComponent/button'
import Link from 'next/link'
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
          <Button href="/" content='Home' />
          <Button href="/blog" content='Blog' />
        </div>
      </div>
    </div>
  );
}

export default Page;
