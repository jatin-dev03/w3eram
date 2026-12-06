'use client'
import { HiOutlineArrowTopRightOnSquare } from "react-icons/hi2";
import Image from 'next/image'
import Link  from "next/link";
import { normalizeUrl, isExternalUrl } from "@/util/url";
import { htmlContent } from "@/util/html";

export default function TestimonialSection({ client_testimonial, services ,company_client, client_testimonial_title, service_used_title }: any) {
    return (
        <div className="flex w-full lg:w-[95%]  py-10 gap-6 justify-between px-6 xl:px-4 2xl:w-[80%]
 mx-auto flex-col md:flex-row    ">
            {/* Client Testimonial Card */}
            <div className="md:w-[40%]">

                <h2 className=" text-homeblack">{client_testimonial_title || "Client Testimonial"}</h2>
                <p className="text-gray-500">See what Our Client say</p>
                <div className="bg-white mt-5 shadow-lg p-6 rounded-xl w-full ">
                    <div className=" py-4 rounded-lg mt-4 relative">
                        <div className="flex sm:flex-nowrap flex-wrap !itmes-start gap-4">
                            {/* <img
                            src="https://via.placeholder.com/50"
                            alt="Client"
                            className="w-12 h-12 rounded-full"
                            /> */}
                            <div className="w-fit  min-w-[80px]">
                                <Image src={'/case-study/client.webp'} alt='w3era solution' height={80} width={80}></Image>
                            </div>
                            <div> 
                                <div className=" text-homegrey" dangerouslySetInnerHTML={htmlContent(client_testimonial)} />
                                <p className="text-homeblack font-medium mt-3">{company_client }</p>
                            </div>
                        </div>
                        <div className="absolute hidden sm:flex top-2 right-2 text-blue-500 text-3xl">
                            <Image src={'/case-study/Vector (2).webp'} alt='w3era solution' height={28} width={28}></Image>
                        </div>
                    </div>
                </div>
            </div>
            {/* Services Used Card */}
            <div className="bg-lightblue h-inherit shadow-lg p-6 rounded-xl w-full md:w-1/2">
                <h2 className="text-homeblack">{service_used_title || "Services Used by Client"}</h2>
                <p className="text-homeblack">List of services utilized by the business to achieve growth.</p>
                <div className="   w-full xl:w-3/4 grid gap-4 sm:grid-cols-2 mt-8">
                    {services?.map((service: any, index: number) => {
                        const url = normalizeUrl(service?.link);
                        const card = (
                            <div className="bg-white cursor-pointer py-4 duration-300 flex justify-around rounded-full text-blue hover:text-pink px-4 shadow-sm font-semibold items-center gap-2">
                                <span>{service?.title}</span>
                                <HiOutlineArrowTopRightOnSquare className="text-2xl font-semibold" />
                            </div>
                        );
                        if (!url) return <div key={index}>{card}</div>;
                        if (isExternalUrl(url)) {
                            return (
                                <a href={url} target="_blank" rel="noopener noreferrer" key={index}>
                                    {card}
                                </a>
                            );
                        }
                        return (
                            <Link href={url} key={index}>
                                {card}
                            </Link>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
