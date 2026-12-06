'use client'
import { awards, Campaigns, clients_say, newsdata, Recognitions } from '@/Data/awards'
import ClientSays from "@/components/CommonComponent/clientSays"
import Footer from "@/components/CommonComponent/footer"
import Header from "@/components/CommonComponent/header"
import Navbar from "@/components/CommonComponent/navbar"
import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { FaHeadphones, FaPhoneAlt } from "react-icons/fa"
import { MdOutlineKeyboardArrowLeft } from "react-icons/md"

import Autoplay from 'embla-carousel-autoplay'
import useEmblaCarousel from 'embla-carousel-react'
import { title } from 'process'
import { MdOutlineKeyboardArrowRight } from "react-icons/md"
import { useMediaQuery } from 'react-responsive'

const AwardSlider = () => {
  const awardsList = [1, 2, 3];
  const [emblaRef] = useEmblaCarousel(
    {
      loop: true,
      align: "center",
    },
    [Autoplay({ delay: 3000, stopOnInteraction: false })]
  );

  return (
    <div className="min-w-full">
      <div className="hidden md:grid grid-cols-3 gap-6 items-center w-full">
        {awardsList.map((point, index) => (
          <div key={index} className="flex justify-center items-center min-w-0">
            <div className="relative h-[160px] w-[160px] md:h-[180px] md:w-[180px] lg:h-[224px] lg:w-[224px]">
              <Image
                fill
                src={`/awards/awardcount${point}.webp`}
                alt={`award banner ${point}`}
                className="object-contain"
                sizes="(min-width: 1024px) 224px, (min-width: 768px) 180px, 160px"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="md:hidden embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex">
          {awardsList.map((point, index) => (
            <div key={index} className="embla__slide flex justify-center items-center shrink-0 basis-full w-full">
              <div className="relative h-[160px] w-[160px]">
                <Image
                  fill
                  src={`/awards/awardcount${point}.webp`}
                  alt={`award banner ${point}`}
                  className="object-contain"
                  sizes="160px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
const Page = () => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const totalSlides = Math.ceil(Campaigns.cards.length / 2);
    const NextArrow = (props: any) => {
        const { onClick } = props;
        return (
            <button
                onClick={onClick}
                className="absolute bottom-[-60px] right-1/2 translate-x-[55px] bg-lightpink hover:bg-pink hover:text-white text-pink p-2 rounded-full shadow-md   transition"
            >
                <MdOutlineKeyboardArrowRight className='text-[32px]' />
            </button>
        );
    };
    const PrevArrow = (props: any) => {
        const { onClick } = props;
        return (
            <button
                onClick={onClick}
                className="absolute bottom-[-60px] left-1/2 translate-x-[-55px] bg-lightpink hover:bg-pink hover:text-white text-pink p-2 rounded-full shadow-md   transition"
            >
                <MdOutlineKeyboardArrowLeft className='text-[32px]' />
            </button>
        );
    };
    const settings = {
        infinite: true,
        speed: 500,
        slidesToShow: 2,
        slidesToScroll: 1,
        nextArrow: <NextArrow />,
        prevArrow: <PrevArrow />,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ]
    };
    return (
        <div>
            <Header />
            <Navbar />
            <div className="bg-[url('/images/priya/banner1-bg.svg')] bg-center bg-cover bg-no-repeat">
                <div className="flex flex-col justify-center w-full h-fit py-4 bg-center">
                    <div className="mx-auto xl:w-[95%] 2xl:w-[80%] px-6 flex justify-center">
                        <div className="flex justify-between flex-wrap lg:flex-nowrap items-start py-4 md:py-10 gap-7">
                            <div className="w-full lg:w-1/2 flex flex-col gap-6">
                                <h1 className="text-white font-bold">W3era Awards & Achievements</h1>
                                <p className="leading-none text-white text-xl md:text-2xl font-bold">
                                    Recognizing Excellence in Search Marketing
                                </p>
                                <div className="text-white text-lg md:text-xl">
                                    For over 15+ years, W3era has been at the forefront of Search marketing innovation. Our dedication to delivering exceptional SEO, PPC, Website Design, Content Marketing, and Search PR solutions has earned us multiple prestigious awards from industry-leading organizations.
                                    <br />
                                    We take immense pride in being recognized for our commitment to excellence, client success, and data-driven marketing strategies. Explore the awards and recognitions that define our success story.
                                </div>
                            </div>
                            <div className="w-full lg:w-1/2 rounded-lg lg:block">
                                <div className='flex flex-col justify-center items-center'>
                                    <Image src="/awards/w3era-awards-achievements.webp" alt="SEO Services" height={318} width={519} className=" hidden lg:flex max-w-full" />
                                    <div className="w-full max-w-none">
                                        <AwardSlider/>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='w-full lg:w-[95%] 2xl:w-[77%] mx-auto'>
                <h2 className='text-center text-homeblack my-10'>{awards.title}</h2>
                <div className="grid grid-cols-1  sm:grid-cols-2  gap-8 p-6">
                    {awards?.cards?.map((award: any, index: number) => (
                        <div key={index} className=" rounded-xl bg-grey group hover:shadow-sm hover:border-t hover:border-slate-200 hover:bg-white duration-300  p-8 flex flex-col items-start">
                            <div className='flex justify-between w-full'>
                                <Image height={74} width={85} src={award.image} alt={award.title} className=" w-auto mb-4 duration-300 group-hover:-translate-y-3" />
                                <Image height={43} width={90} src={'/awards/awards6.webp'} alt={award.title} className=" w-auto mb-4" />
                            </div>
                            <h3 className=" text-[22px] !lg:text-[26px] font-semibold">{award.title}</h3>
                            <div className=" text-homeblack mt-2 font-semibold text-[18px]">
                                Awarded by: <span className='text-blue'>{award.awarded}</span>
                            </div>
                            <p className="text-[18px] text-homegrey mt-2">{award.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className='bg-grey py-16 '>
                <div className='w-full lg:w-[95%] px-3 mb-8 2xl:w-[77%] mx-auto'>
                    <h2 className='text-center text-homeblack'>{Recognitions?.title}</h2>
                    <p className='text-center text-homegrey'>{Recognitions.description}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6 w-full lg:w-[95%] 2xl:w-[77%] mx-auto">
                    {Recognitions?.cards.map((cert, index) => (
                        <div key={index} className=" rounded-xl mb-10 group relative hover:shadow-md p-6 mt-12 bg-white flex flex-col items-start">
                            <div className='absolute bg-white flex justify-center group-hover:-translate-y-3 group-hover:shadow-2xl duration-300 items-center  p-5 min-w-[128px] h-[79px]   
                    rounded-lg border-lightblue border-[3px] -top-10 '>
                                <Image
                                    src={cert.image}
                                    alt={cert.image_alt || title}
                                    width={57}
                                    height={62}
                                    className=" w-fit"
                                />
                            </div>
                            <h3 className="text-lg font-semibold mt-12">{cert.title}</h3>
                            <p className=" text-[18px] text-gray-600 mt-2">{cert.description}</p>
                        </div>
                    ))}
                </div>
            </div>
            {/* <div className="w-full lg:w-[95%] 2xl:w-[77%] mx-auto">
                <section className=" px-4 text-center  py-12 relative">
                    <h2 className="text-3xl text-homeblack font-bold">{Campaigns.title}</h2>
                    <p className="text-gray-600 mt-2">{Campaigns.description}</p>
                    <div className="mt-8 mb-16  mx-auto relative">
                        <Slider {...settings}>
                            {Campaigns.cards.map((campaign, index) => (
                                <div key={index} className="px-2">
                                    <div className="w-full min-h-[320px] border border-slate-200 shadow-lg rounded-lg p-5 text-left bg-white">
                                        <div  className="flex items-center mb-3 gap-4">
                                        <Image
                                          src={campaign.user || "/placeholder.svg"}
                                          alt="User"
                                          width={48}
                                          height={48}
                                          className="h-12 w-12 rounded-full object-cover"
                                          unoptimized
                                        />
                                        </div>
                                        <h3 className="text-lg mb-3 font-semibold">{campaign.title}</h3>
                                        <p className="text-gray-800">
                                            <strong>Client:</strong>{" "}
                                            <span className="text-blue">{campaign.Client}</span>{" "}
                                            <strong>Awarded By:</strong>{" "}
                                            <span className="text-blue">{campaign.Awarded}</span>
                                        </p>
                                        <p className="mt-2 text-gray-600 text-[18px]">{campaign.Success}</p>
                                    </div>
                                </div>
                            ))}
                        </Slider>
                    </div>
                </section>
            </div> */}
            <div className="w-full  bg-[url('/awards/newsBg.webp')] bg-cover bg-center">
                <div className="w-full px-4 lg:w-[95%] 2xl:w-[77%] mx-auto py-16">
                    <h2 className="text-2xl text-center text-homeblack font-bold">{newsdata.title}</h2>
                    <p className="text-gray-600 mt-5 text-center">{newsdata.description}</p>
                    <div className="mt-8 space-y-2">
                        {newsdata.cards.map((card: any, index: number) => (
                            <div
                                key={index}
                                className={`flex w-full flex-col-reverse   items-center gap-4 ${index % 2 === 0 ? "sm:flex-row" : "sm:flex-row-reverse"
                                    } justify-around`} >
                                <div className="rounded-lg p-4 bg-white shadow-lg max-w-[555px] flex flex-col items-start">
                                    <div className="border-b-2 border-lightblue w-full mb-3">
                                        {card.icons && (
                                            <Image
                                                src={card.icons}
                                                alt="Icon"
                                                width={114}
                                                height={50}
                                                className="w-auto mb-4"
                                            />
                                        )}
                                    </div>
                                    <p className=" lg:text-[20px]  text-[16px] sm:text-[18px] xl:text-[24px] font-medium">{card.title}</p>
                                </div>
                                {card.image && (
                                    <div className="relative mt-4 sm:mt-0 group inline-block">
                                        <div className="absolute inset-0 opacity-40 transition-transform duration-200 group-hover:opacity-100 group-hover:translate-x-2 group-hover:scale-110 group-hover:rotate-6">
                                            <Image src={card.image} alt={card.image_alt} width={150} height={150} className='w-auto' />
                                        </div>
                                        <div className="relative transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105">
                                            <Image src={card.image} alt={card.image_alt} width={150} height={150} className='w-auto' />
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            <ClientSays props={clients_say} />
            <div className='w-full py-12'>
                <div className='w-full  lg:w-[95%] 2xl:w-[77%] flex flex-col lg:flex-row justify-center lg:justify-between items-center mx-auto'>
                    <div className='flex  justify-start lg:justify-center lg:w-fit '>
                        <Image
                            src={'/awards/AI-SEO-agent.webp'}
                            alt={'AI SEO expert'}
                            width={447}
                            height={300}
                            className=" w-fit"
                        />
                    </div>
                    <div className=' text-center lg:text-left md:w-[80%] px-3 md:px-0 lg:w-1/2'>
                        <div className='text-[22px] md:text-[26px] xl:text-[38px] font-semibold text-homeblack'>
                            Work with an Award-Winning Search Marketing Partner
                        </div>
                        <p className='text-homegrey'>Partner with W3era and take your business to the next level with a globally recognised, award-winning Search marketing team.</p>
                        <div className='text-blue text-[22px] md:text-[26px] xl:text-[28px] font-semibold'>Want to boost your brand’s online presence? <br />Let’s make it happen!</div>
                        <div className='mt-5 justify-center lg:justify-start flex-wrap flex gap-5'>
                            <Link href={'/get-a-free-quote/'}>
                            <span className='bg-pink flex hover:bg-white duration-300 hover:text-pink border-2 
                            hover:border-pink border-white  items-center gap-5[22px] px-4 rounded-xl text-white py-2'>
                                
                                <FaPhoneAlt className='mr-2' />  Get a Free Consultation</span>
                                </Link>
                                <Link href={'https://meetings.hubspot.com/sakshi-jass?uuid=ae684c90-b22d-4aed-a972-4de20bef7f87/'}>

                            <span className='flex text-pink border-2 duration-300 hover:bg-pink
                        hover:text-white border-pink  items-center gap-5 xl:text-[22px] px-4 rounded-xl  py-2'><FaHeadphones />
                                Speak to an Expert Today!
                            </span>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Page
