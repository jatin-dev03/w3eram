'use client';

import dynamic from "next/dynamic";
import { StyledWrapper } from "@/components/Styled";
import { htmlContent } from "@/util/html";

const VideoPlayer = dynamic(() => import("@/components/serviceComponent/video-player"), {
  ssr: false,
});

const VideoContent = ({ data }: any) => {
  // console.log("video data is ", data);

  return (
    <>
      <div className="w-full flex flex-col items-center lg:w-[90%] xl:w-[80%] 2xl:w-[80%] mx-auto px-6 xl:px-2 py-12">
        {data?.title && (
          <h2 className="text-center text-blue-600 font-bold text-2xl md:text-3xl mb-6">
            {data?.title}
          </h2>
        )}

        <div className="relative w-full max-w-[816px] mt-12 sm:mt-6 mx-auto  overflow-hidden shadow-lg">
          <div className="pt-[56.25%] border-2 relative rounded-xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full z-20 pointer-events-none rounded-xl shadow-[inset_0_0_50px_rgba(0,0,0,0.9)]" />

            <VideoPlayer video={data?.video} thumbnail={data?.thumbnail} />
          </div>
        </div>

        <div
          className={` w-full mt-[-250px] bg-white pt-5 md:p-8 ${
            data?.description ? "md:border-2 border-blue rounded-3xl md:shadow-lg" : ""
          }`}
        >
          <StyledWrapper>
            <div className="mt-[270px] mx-auto md:grid-cols-2 gap-6 text-homegrey text-lg">
              {data?.description && (
                <p dangerouslySetInnerHTML={htmlContent(data?.description)} />
              )}
            </div>
          </StyledWrapper>
        </div>
      </div>
    </>
  );
};

export default VideoContent;
