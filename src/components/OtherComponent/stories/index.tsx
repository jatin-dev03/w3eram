import { PiArrowUpRight } from 'react-icons/pi';
import Link from 'next/link';
import Image from 'next/image';

const Stories = ({ props }: any) => {
  return (
    <div className='relative'>
      <div className='w-full py-12'>
        <div className='xl:w-[95%]  2xl:w-[80%] w-full px-6  mx-auto'>
          <p className='text-[32px] text-center lg:text-[48px] font-bold text-homeblack'>Stories</p>
          <div className='flex gap-3 mt-6 flex-wrap justify-center'>
            {props?.map((elem: any, index: number) => (
              <Link
                key={index}
                href={`/web-stories/${elem?.slug}`}
                className='relative h-[573px] hover:cursor-pointer w-full sm:w-[48%] md:w-[32%] lg:w-[24%] justify-center group rounded-lg overflow-hidden'
              >
                <Image
                  src={elem.image}
                  alt={elem?.image_alt}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
                <div className='absolute top-0 left-0 w-full h-full rounded-lg bg-linear-to-t/srgb from-black to-transparent flex flex-col justify-between p-4'>
                  <div className='flex justify-end'>
                    <div className='min-w-[42px] h-[42px] rounded-full flex justify-center items-center group-hover:bg-white duration-200'>
                      <PiArrowUpRight className='text-pink text-[28px] duration-200 group-hover:rotate-45' />
                    </div>
                  </div>
                  <div className='text-white'>
                    <div
                      className="text-[18px] font-bold "
                      dangerouslySetInnerHTML={{ __html: elem?.title }}
                    ></div>
                    <p className='text-[14px] mt-1'>
                      {elem?.description}
                    </p>
                    <div className='mt-4'>
                      <p className='font-medium'>{elem?.author}</p>
                      <p>On {elem?.post_date}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

export default Stories;
