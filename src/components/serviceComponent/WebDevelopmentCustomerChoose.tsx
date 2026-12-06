"use client";
import Button from '@/components/CommonComponent/button';
import ClientsCount from '@/components/CommonComponent/ClientsCount';
import JsonData from '@/Data/Webdevelopment.json';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo } from 'react';
const CustomerChoose = () => {
    const dataCard=JsonData.dataCard
   
    function splitStringByLastWords(text: any, numOfWords: number) {
        const words = text.split(' '); // Split the string by spaces to get individual words

        if (numOfWords >= words.length) {
            return { first: '', second: text };
        }
        const splitIndex = words.length - numOfWords;
        const firstPart = words.slice(0, splitIndex).join(' ');
        const secondPart = words.slice(splitIndex).join(' ');
        return { first: firstPart, second: secondPart };
    }
    const data = useMemo(() => splitStringByLastWords(dataCard?.title || '', 2), [dataCard?.title]);


    return (
        <div className='w-full bg-white border-b-2 border-lightblue py-10 lg:py-12'>
            <div className='mb-12 md:mb-16 leading-[29px] md:w-[80%] px-4 lg:w-[60%] xl:w-[50%] text-center mx-auto pt-4 flex flex-col gap-3'>
                <h2 className='lg:leading-[52px] text-center font-bold'>{data.first} <span className='text-pink'>{data.second}</span></h2>
                {/* <p className='text-[24px] font-medium'>{props?.subtitle}</p> */}
                <p className='text-[16px] lg:text-[18px] text-center text-homegrey mt-4 font-normal leading-tight'>
                    {dataCard?.descriptions}
                </p>
            </div>
            <div className='w-full px-4  xl:w-[95%]  2xl:w-[75%] mx-auto flex justify-center gap-5 flex-wrap '>
                {dataCard?.card?.map((card: any, index: number) => (
                    <div
                        key={index}
                        className="max-w-[404px] w-full sm:max-w-[45%] lg:max-w-[30%] text-center group mt-16 duration-300 ease-in-out hover:shadow-xl border-2 relative border-lightblue min-h-[219px] bg-white rounded-xl group leading-[29px] p-10 flex flex-col gap-3"
                    >
                        <div
                            className="bg-lightblue group-hover:bg-blue duration-300 absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-1/2 rounded-full p-4 w-[120px] h-[120px] flex justify-center items-center"
                        >
                            <Image
                                src={card.image}
                                alt={card.title}
                                height={56}
                                width={56}
                                className="group-hover:filter group-hover:invert group-hover:brightness-0"
                            />
                        </div>
                        <p className="text-[22px] text-homeblack mt-10 lg:text-[24px] font-bold">{card.title}</p>
                        <p className="text-[16px] text-homegrey leading-tight">
                            {card.Descriptions}
                        </p>
                    </div>
                ))}
                {/* <div className='sm:h-[284px] lg:w-[30%] flex  justify-center items-center'> */}
                    <div className='flex flex-col mt-8 justify-center items-center gap-2'>
                        <div>
                            <Button href={'/contact-us'} content={'Contact Us'} />
                        </div>
                        <ClientsCount />
                    {/* </div> */}
                </div>
            </div >
        </div>
    );
}

export default CustomerChoose;
