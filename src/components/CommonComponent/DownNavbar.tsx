"use client";
import { Useapi } from '@/helpers/apiContext';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { FiTool } from 'react-icons/fi';
import { MdBusinessCenter, MdTrendingUp, MdWifiCalling3 } from "react-icons/md";
import { TbSchool } from 'react-icons/tb';
const Header = () => {
  const { basic_details } = Useapi();
  const [callOpen, setCallOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!callOpen) return;
    const onPointerDown = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setCallOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, [callOpen]);
  const salesNumber = basic_details?.basic_details[0]
                      ? basic_details?.basic_details[0]?.country === 'US'
                        ? basic_details?.basic_details[0]?.us_number || ''
                        : basic_details?.basic_details[0]?.phonenumber || ''
                      : ''
  const careersNumber = "+91-8306229633"
  const academyNumber="+91-9887555600"

      const content = (
        <div className="w-64 p-2">
            <div className="text-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Select a Department</h3>
                <p className="text-sm text-gray-600">We&apos;ll connect you to the right team.</p>
            </div>

            <div className="space-y-3">
                {/* Sales Option */}

                <Link href={`tel:${academyNumber}`} className="block">
                    <div className="flex items-center p-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer group hover:bg-[#fde3d8af] hover:border-orange">
                        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:text-orange">
                            <TbSchool className="text-xl" />
                        </div>
                        <div className="ml-3 flex-1">
                            <div className="font-medium text-black">Academy</div>
                            <div className="text-sm text-gray-500">{academyNumber}</div>
                        </div>
                    </div>
                </Link>

                {/* Careers Option */}
                <Link href={`tel:${careersNumber}`} className="block">
                    <div className="flex items-center p-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer group hover:bg-lightblue hover:border-blue">
                        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:text-blue">
                            <MdBusinessCenter className="text-xl" />
                        </div>
                        <div className="ml-3 flex-1">
                            <div className="font-medium text-black">Careers & HR</div>
                            <div className="text-sm text-gray-500">{careersNumber}</div>
                        </div>
                    </div>
                </Link>
                <Link href={`tel:${salesNumber}`} className="block">
                    <div className="flex items-center p-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer group hover:bg-lightpink hover:border-pink">
                        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:text-pink">
                            <MdTrendingUp className="text-xl" />
                        </div>
                        <div className="ml-3 flex-1">
                            <div className="font-medium text-black">Sales & Support</div>
                            <div className="text-sm text-gray-500">{salesNumber}</div>
                        </div>
                    </div>
                </Link>


            </div>
        </div>
    )
  return (
    <>
      <div className='bg-purple flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:hidden text-white'>
       <div className="shrink-0">
                <Link
                  href={'https://wranker.com/'}
                  target="_blank"
                  aria-label="Explore Seo tools"
                  title="Explore Seo tools"
                  className="bg-pinkdarker text-white rounded-md py-2 px-4 text-sm font-semibold group transition duration-300 overflow-hidden inline-flex items-center gap-2"
                >
                  <span className="redirect-to-app_w3era-laptop">
                    Explore New SEO Tools
                  </span>
                  <span className="redirect-to-app_w3era-mobile">
                    New SEO Tools
                  </span>
                  <FiTool className="text-[20px] hidden sm:block opacity-0 group-hover:opacity-100 transition duration-300 group-hover:translate-x-2" />
                </Link>
              </div>

        <div className="relative" ref={popoverRef}>
            <button
                type="button"
                aria-label="Call W3era"
                aria-expanded={callOpen}
                onClick={() => setCallOpen((prev) => !prev)}
                className="mr-5 flex bg-pinkdarker items-center justify-center px-2 w-[40px] h-[40px] py-[8px] 2xl:py-3 text-white bg-pink hover:bg-pinkdarker rounded-full transition duration-300"
            >
                <span
                    className="font-semibold text-[24px]"
                    style={{
                        animation: "shake 0.5s ease-in-out infinite",
                        display: "inline-block",
                    }}
                >
                    <MdWifiCalling3 />
                </span>
            </button>
            {callOpen && (
                <div className="call-popup-overlay absolute right-5 top-12 z-50 rounded-lg bg-white shadow-xl border border-gray-200">
                    {content}
                </div>
            )}
        </div>

          
          </div>
        
    </>
  );
};

export default Header;
