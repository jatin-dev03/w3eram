'use client'
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const Index = () => {
  const [websiteUrl, setWebsiteUrl] = useState(''); // State to hold user input
  const router = useRouter(); // Next.js router for navigation

  const handleCheckNow = () => {
    if (websiteUrl.trim()) {
      router.push(`/website-seo-analyzer`);
    }
     else {
      alert('Please enter a valid website URL.');
    }
  };
  return (
<div className="w-full py-4 lg:py-16 relative">
  {/* Background image */}
  <div className="absolute inset-0 z-0">
    <Image 
      src="/images/home-middle-banner.webp" 
      alt="home-middle-banner" 
      fill 
      className="object-cover" 
    />
  </div>

  {/* Content */}
  <div className="relative z-1 xl:w-[50%] flex flex-col items-center justify-center text-white px-4 mx-auto w-full">
    <p className="text-[16px] lg:text-[18px] text-center font-semibold">LET’S GET STARTED.</p>
    <h2 className="text-[28px] md:text-[38px] font-bold text-center md:text-left capitalize">
      Get a Free Website SEO Audit
    </h2>
    <div className="mt-5 w-full flex text-homeblack justify-center">
      <input
        type="text"
        placeholder="Website URL"
        value={websiteUrl}
        onChange={(e) => setWebsiteUrl(e.target.value)}
        className="p-4 border-none outline-hidden px-4 w-full sm:w-2/3 bg-white rounded-full"
      />
    </div>
    <div className="flex justify-center mt-4">
      <button
        onClick={handleCheckNow}
        className="py-3 rounded-full px-10 hover:bg-pinkdarker duration-300 hover:border-pink text-[18px] border-2 border-white"
      >
        Submit Now
      </button>
    </div>
  </div>
</div>

  );
};

export default Index;
