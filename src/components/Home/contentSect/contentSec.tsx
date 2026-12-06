import Button from "@/components/CommonComponent/button";
import Form from "@/components/Home/Form";
import MarketingGrowth from "@/components/Home/marketingGrowth";
import Link from "next/link";
import { StyledWrapper } from "./styles";
// const Button = dynamic(() => import("@/components/CommonComponent/button"), { ssr: false });`
const ContentSec = ({ props, data }: any) => {
  return (
    <div className="pt-20 space-y-5">
      <div className="w-[98%] lg:w-[95%]  px-4 text-[20px] leading-10  contentsection1 bg-white 2xl:w-[80%] mx-auto">
        <StyledWrapper>
          {props?.description && (
            <div
              className=" leading-8 text-center text-homeblack   w-full "
              dangerouslySetInnerHTML={{ __html: props?.description }}
            />
          )}
        </StyledWrapper>
        <div className="flex relative gap-8 mt-5  flex-col lg:flex-row justify-between">
          <div className="lg:w-[60%]">
            <MarketingGrowth Data={data} />
          </div>
          <div className=" lg:block lg:w-[40%]">
            <div className="">
              <Form />
            </div>
          </div>{" "}
        </div>
        <div className='  contentsection1 mt-8 '>
          <div className='flex justify-center md:flex-row flex-col text-sm gap-4'>
            <Button href={'/get-a-free-quote'} content={'Get Your Custom SEM Proposal '} />
            <Button href={'/sem/services/'} content={' Explore All Search Marketing Solutions'} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContentSec;
