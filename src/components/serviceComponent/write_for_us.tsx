"use client";
import Navbar from "@/components/CommonComponent/navbar";
import Image from "next/image";
import { useEffect, useState } from "react";
import React from "react";
import Button from "@/components/CommonComponent/button";
import Link from "next/link";
import { StyledWrapper } from "@/components/Styled";
import DownNavbar from "@/components/CommonComponent/DownNavbar";
import WriteForUsForm from "@/components/OtherComponent/writeForUsComponent/WriteForUsForm";

const Write_for_us = ({ result }: any) => {
  const [data, setdata] = useState<any>();
  const [err, seterr] = useState<any>(false);

  useEffect(() => {
    setdata(result?.data);
  }, [result]);

  if (err) {
    return (
      <div className="w-full">
        <DownNavbar />
        <Navbar />
        <div className="w-full flex justify-center items-center bg-lightblue">
          <div className="flex flex-col justify-center items-center max-h-[500px] xl:w-[95%]  2xl:w-[75%] px-6 mx-auto">
            <Link href={"/"}>
              <Image
                src="/images/loader.gif"
                height={500}
                width={500}
                alt="Loading Animation"
              />
            </Link>
            <p className="text-[48px] font-extrabold  text-center mt-6 drop-shadow-lg">
              404 Page Not Found
            </p>
            <div className="mt-8 pb-24 flex gap-4">
              <Button href="/" content="Home" />
              <Button href="/blog" content="Blog" />
            </div>
          </div>
        </div>
      </div>
    );
  }
  return (
    <div>
      {
        <div>
          {result?.pagetype == "service" && (
            <div className="">
              <div>
                <div className="bg-lightblue  flex justify-center  w-full  h-fit min-h-[400px] md:min-h-[500px] relative overflow-hidden">
                  <div
                    className="hidden md:block absolute inset-0 z-0"
                    style={{
                      backgroundImage: `url(${
                        [
                          "/blog/blog-inner-bg1.svg",
                          "/blog/blog-inner-bg2.svg",
                          "/blog/blog-inner-bg3.svg",
                          "/blog/blog-inner-bg4.svg",
                          "/blog/blog-inner-bg5.svg",
                        ][Math.floor(Math.random() * 5)]
                      })`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      backgroundRepeat: "no-repeat",
                      opacity: 0.8,
                    }}
                  ></div>
                  <div className="mx-auto xl:w-[95%] 2xl:w-[80%] px-4 sm:px-6 flex justify-center relative z-10 w-full">
                    <div className="flex flex-col lg:flex-row justify-center items-center py-4 md:py-10 gap-5 md:gap-7 w-full">
                      <div className="w-full lg:w-[60%] pt-2 flex flex-col items-center lg:items-start justify-center gap-4 md:gap-6 px-4 sm:px-0">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl xl:text-5xl leading-tight xl:leading-[55px] font-bold text-center lg:text-left">
                          {result.data.title}
                        </h1>

                        <StyledWrapper className="w-full">
                          <div
                            className="text-homegrey justify-content text-base md:text-lg text-center lg:text-left"
                            dangerouslySetInnerHTML={{
                              __html: result.data.description ??'',
                            }}
                          ></div>
                        </StyledWrapper>

                        <div className="flex flex-col sm:flex-row flex-wrap justify-center lg:justify-start gap-3 sm:gap-5 w-full">
                          <span className="w-full sm:w-auto"><Button href="mailto:contributor@w3era.com"
                              content={"Contact Us"}
                              className="w-full sm:w-auto"
                            /></span>
                          {result.data.btntext &&
                            result.data.btnlink &&
                            (result.data.btnlink.includes("tel:") ? (
                              <span className="w-full sm:w-auto"><Button href={result.data.btnlink}
                                  content={result.data.btntext}
                                  className="w-full sm:w-auto"
                                /></span>
                            ) : (
                              <span className="w-full sm:w-auto"><Button href={`/${result.data.btnlink}`}
                                  content={result.data.btntext}
                                  className="w-full sm:w-auto"
                                /></span>
                            ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              {data?.contentsection1?.description && (
                <div className="w-full mx-auto xl:w-[95%] 2xl:w-[80%] flex flex-col lg:flex-row gap-8 px-6 py-12">
                  <div className="w-full lg:w-[60%]">
                    <StyledWrapper>
                      <div
                        className=""
                        dangerouslySetInnerHTML={{
                          __html: data?.contentsection1?.description ?? "",
                        }}
                      />
                    </StyledWrapper>
                  </div>
                  <div className="w-full lg:w-[40%]">
                    <WriteForUsForm />
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      }
    </div>
  );
};
export default Write_for_us;
