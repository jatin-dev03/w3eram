import Image from "next/image";
import React from "react";
import Button from "@/components/CommonComponent/button";
import Link from "next/link";

function ppc() {
  return (
    <>
      <div className="w-full py-12 xl:py-16 lg:w-[95%] px-6 xl:px-4 2xl:w-[80%] mx-auto">
        <div className=" p-8 md:p-10 lg:p-12 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-4xl font-bold text-gray-800 mb-6">
            PPC Mastery That Drives Millions, Not Maybes
          </h1>

          <p className="text-lg md:text-xl text-gray-600 mb-10">
            Tired of spending on Ads without getting results? You are not alone.
            But, you can trust us! With a performance-first mindset and using a
            proven optimisation framework, we have helped brands of all sizes
            generate real returns.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mx-auto gap-2 my-12">
          <div className="flex justify-center items-center gap-2">
              <Image
                src="/test/smb.png"
                alt="smb"
                width={120}
                height={120}
                className="rounded-xl object-cover"
              />
            </div>

            <div className="flex justify-center items-center gap-2">
              <Image
                src="/test/managed.png"
                alt="managed"
                width={120}
                height={120}
                className="rounded-xl object-cover"
              />
            </div>

            <div className="flex justify-center items-center gap-2">
              <Image
                src="/test/digital.png"
                alt="digital"
                width={120}
                height={120}
                className="rounded-xl object-cover"
              />
            </div>

            <div className="flex justify-center items-center gap-2">
              <Image
                src="/test/trained.png"
                alt="trained"
                width={120}
                height={120}
                className="rounded-xl object-cover"
              />
            </div>
          </div>
          <div className="flex justify-center items-center mt-4">
            <Button target="_blank" href={'/get-a-free-quote'} content="GET IN TOUCH">
              </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ppc;
