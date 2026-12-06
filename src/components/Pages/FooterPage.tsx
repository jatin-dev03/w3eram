"use client"
import Footercontact from "@/components/CommonComponent/footercontact";
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import { FaFacebook, FaInstagram, FaLinkedin, FaMinus, FaPinterest, FaYoutube } from "react-icons/fa";
import { FaPhone, FaXTwitter } from "react-icons/fa6";
import { IoIosStar, IoIosStarHalf } from "react-icons/io";
import { IoLocationOutline } from "react-icons/io5";
import { MdBusinessCenter } from "react-icons/md";
import { TbSchool } from "react-icons/tb";
import { MdEmail } from "react-icons/md";
const FooterBanner = dynamic(() => import('@/components/CommonComponent/footer-banner'), {
    loading: () => <p>Loading Footer Banner...</p>,
    // Optionally, you can disable SSR if the component relies on browser-specific APIs:
    // ssr: false,
});
const FooterSubscribeForm = dynamic(() => import('@/components/Pages/FooterSubscribeForm'), {
    loading: () => null,
    ssr: false,
});
const FooterServicesColumn = dynamic(() => import('@/components/Pages/FooterServicesColumn'), {
    loading: () => null,
    ssr: false,
});
const Footer = ({ basic_details }: any) => {
    const contacts = [
        {
            label: "Academy",
            phone: "+91-9887555600",
            icon: <TbSchool className="text-xl" />,
            href: "tel:+919887555600",
        },
        {
            label: "Careers & HR",
            phone: "+91-8306229633",
            icon: <MdBusinessCenter className="text-xl" />,
            href: "tel:+918306229633",
        },
        {
            label: "E-mail",
            phone: "hr@w3era.com",
            icon: <MdEmail className="text-xl" />,
            href: "mailto:hr@w3era.com",
        },
        {
            label: "Sales & Support",
            phone: basic_details?.basic_details[0].phonenumber,
            icon: <FaPhone className="text-[16px]" />,
            href: basic_details?.basic_details[0].phonenumber
                ? `tel:${basic_details.basic_details[0].phonenumber}`
                : "#",
        },
    ]

    return (
        <>
            <FooterBanner />
            <footer className='w-full max-w-full overflow-x-hidden bg-blue' >
                <div className='xl:w-[95%]  2xl:w-[80%] text-white pt-0 lg:py-16 mx-auto '>
                    <div className='flex justify-between md:flex-row px-7 gap-5 flex-col '>
                        <div className='md:w-1/2'>
                            <p className=' text-[24px] mt-3 md:text-[30px] lg:text-[36px] font-semibold leading-tight text-center sm:text-left'>
                                {basic_details?.subscribeto[0].title}
                                {basic_details?.subscribeto[0].subtitle}
                            </p>
                        </div>
                        <div className='md:w-[45%] mt-3'>

                            <FooterSubscribeForm />
                        </div>
                    </div>
                    {/* put here */}
                    <div className=' mt-12 lg:mt-28  flex-wrap  lg:flex-nowrap flex lg:justify-around gap-8 px-7'>
                        <div className=' w-full  sm:w-1/4'>
                            <div className=''>
                                <p className='text-[21px] flex  font-medium w-full  sm:border-b-2'>About Company <FaMinus className='mt-2 mx-2 sm:hidden' />
                                </p></div>
                            <ul className='text-[14px] font-medium flex flex-col gap-2 py-3'>

                                <li className="group relative">
                                    <Link target="_blank" href={'/about-us'} className="hover:no-underline">
                                        About Us
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/case-studies'} className="hover:no-underline">
                                        Case Study
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>

                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/portfolio'} className="hover:no-underline">
                                        Portfolio
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>

                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/contact-us'} className="hover:no-underline">
                                        Contact Us
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>

                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/testimonials'} className="hover:no-underline">
                                        Testimonials
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>

                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/faq'} className="hover:no-underline">

                                        Frequently Asked Questions
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[180px]"></span>

                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/life-at-w3era'} className="hover:no-underline">
                                        Life at W3era
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/write-for-us'} className="hover:no-underline">
                                        Write For Us
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/meet-our-team'} className="hover:no-underline">
                                        Meet Our Team
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/sitemap'} className="hover:no-underline">
                                        Sitemap
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[50px]"></span>
                                </li>
                            </ul>
                            <div className='flex gap-2 items-center'>
                                <p className='text-[21px] flex  font-medium w-full  sm:border-b-2'>Connect with Social<FaMinus className=' mt-2 mx-2 sm:hidden' />
                                </p>
                            </div>
                            <div className='flex
                        gap-2 mt-5 text-black flex-wrap'>
                                <Link target="_blank" rel="nofollow noreferrer" href={basic_details?.basic_details[0].facebook_url || ''}
                                    aria-label="Go to  w3era facebook page" title="Go to Home w3era facebook page" >
                                    <div className='w-[26px] h-[26px] rounded-full flex justify-center items-center bg-white'>
                                        <FaFacebook />
                                    </div>
                                </Link>
                                <Link target="_blank" rel="nofollow noreferrer" href={basic_details?.basic_details[0].instagram_url || ''}
                                    aria-label="Go to  w3era Instagram page" title="Go to Home w3era Instagram page">
                                    <div className='w-[26px] h-[26px] flex justify-center items-center rounded-full  bg-white'>
                                        <FaInstagram />
                                    </div>
                                </Link>
                                <Link target="_blank" rel="nofollow noreferrer" href={basic_details?.basic_details[0].linkedin_url || ''}
                                    aria-label="Go to  w3era Linkedin page" title="Go to Home w3era Linkedin page">
                                    <div className='w-[26px] h-[26px] flex justify-center items-center rounded-full  bg-white'>
                                        <FaLinkedin />
                                    </div>
                                </Link>
                                <Link target="_blank" rel="nofollow noreferrer" href={basic_details?.basic_details[0].twitter_url || ''}
                                    aria-label="Go to  w3era Twitter page" title="Go to Home w3era Twitter page"
                                >
                                    <div className='w-[26px] h-[26px] flex justify-center items-center rounded-full  bg-white'>
                                        <FaXTwitter />
                                    </div>
                                </Link>
                                <Link target="_blank" rel="nofollow noreferrer" href={basic_details?.basic_details[0].youtube_url || ''}
                                    aria-label="Go to  w3era Youtube page" title="Go to Home w3era Youtube page"
                                >
                                    <div className='w-[26px] h-[26px] flex justify-center items-center rounded-full  bg-white'>
                                        <FaYoutube />
                                    </div>
                                </Link>
                                {/* <Link target="_blank" href={basic_details?.basic_details[0].skype_url || ''}
                                    aria-label="Go to  w3era Skype page" title="Go to Home w3era Skype page"
                                >
                                    <div className='w-[26px] h-[26px] flex justify-center items-center rounded-full  bg-white'>
                                        <FaSkype />
                                    </div>
                                </Link> */}
                                <Link target="_blank" rel="nofollow noreferrer" href={basic_details?.basic_details[0].pinterest_url || ''}
                                    aria-label="Go to  w3era Pinterest page" title="Go to Home w3era Pinterest page"
                                >
                                    <div className='w-[26px] h-[26px] flex justify-center items-center rounded-full  bg-white'>
                                        <FaPinterest />
                                    </div>
                                </Link>
                                <Link target="_blank" rel="nofollow noreferrer" href={basic_details?.basic_details[0].gmb_url || ''}
                                    aria-label="Go to  w3era GMB page" title="Go to Home w3era GMB page"
                                >
                                    <div className='w-[26px] h-[26px] flex justify-center items-center rounded-full  bg-white'>
                                        <IoLocationOutline />
                                    </div>
                                </Link>
                            </div>
                            <Link target="_blank" rel="nofollow noreferrer" href={'https://clutch.co/profile/w3era-web-technology?utm_source=widget&utm_medium=2&utm_campaign=widget&utm_content=num_reviews&utm_term=www.w3era.com#reviews'}>
                                <Image
                                    src={'/images/client-review-cluch.webp'} // Ensure this path is correct
                                    alt={'W3era Review on Clutch'}
                                    height={106}
                                    width={200}
                                    className='mt-7'
                                />
                            </Link>
                        </div>
                        <div className='   w-full sm:w-1/4'>
                           
  <div className="flex gap-2 items-center">
    <p className="text-[21px] flex font-medium w-full sm:border-b-2">
      Resources
      <FaMinus className="mt-2 mx-2 sm:hidden" />
    </p>
  </div>
                            <ul className='text-[14px] font-medium flex flex-col gap-2 py-3'>
                                <li className="group relative" >
                                    <Link target="_blank" href={'/blog'} className="hover:no-underline">
                                        Blogs
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[40px]"></span>
                                </li>
                                <li className="group relative" >
                                    <Link target="_blank" href={'/news'} className="hover:no-underline">
                                        News
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[40px]"></span>
                                </li>
                                <li className="group relative" >
                                    <Link target="_blank" href={'/mentions'} className="hover:no-underline">
                                        Our Mentions
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[40px]"></span>
                                </li>   
                               
                                <li className="group relative" >
                                    <Link target="_blank" href={'/career'} className="hover:no-underline">
                                        Career
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[40px]"></span>
                                </li>
                                <li className="group relative" >
                                    <Link target="_blank" href={'/seo-tools'} className="hover:no-underline">
                                        SEO Tools
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[60px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/seo-tools/website-seo-analyzer/'} className="hover:no-underline">
                                        Website Audit Tool
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[110px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/seo-by-industry'} className="hover:no-underline">
                                        SEO By Industry
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/our-client-list'} className="hover:no-underline">
                                        Our Clients
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/refund-policy'} className="hover:no-underline">
                                        Refund Policy
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>
                                </li>
                                <li className="group relative">
                                    <Link target="_blank" href={'/privacy-policy'} className="hover:no-underline">
                                        Privacy Policy
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[80px]"></span>
                                </li>
                                <li className="group relative" >
                                    <Link target="_blank" href={'/terms-conditions'} className="hover:no-underline">
                                        Terms & Conditions
                                    </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[120px]"></span>
                                </li>
                                {/* <li className="group relative" >
                                    <Link target="_blank" href={'/seo/services/usa/'} className="hover:no-underline">
                                        SEO Service USA                             </Link>
                                    <span className="absolute left-0 bottom-[-3px] w-0 h-[2px] bg-current transition-all duration-300 group-hover:w-[120px]"></span>
                                </li> */}
                            </ul>
                            {/* <Link target="_blank" href={'https://www.semrush.com/agencies/w3era-web-technology-pvt-ltd/'}> */}
       <div className="mt-3 min-[620px]:max-[727px]:mt-8">
  <Image
    src="/images/footer-enquiry-form.webp"
    alt="W3era SEMrush Certified Agency Partner"
    width={108}
    height={108}
    className="w-[108px] h-[108px] object-contain"
  />
</div>
                            {/* </Link> */}
                        </div>
                        <FooterServicesColumn />
                        <div className='w-full lg:w-1/4'>
                            <div className='flex gap-2 items-center'><p className='text-[21px] flex  font-medium w-full  sm:border-b-2'>Head Office </p>
                                <FaMinus className='mt-2 mx-2 sm:hidden' />
                            </div>
                            <div className='flex gap-4 mt-4 items-start'>
                                <div className='relative w-[68px] h-[68px] rounded-full overflow-hidden border-[3px] border-[#151337] bg-[#A9D6EE] shrink-0 shadow-sm flex flex-col justify-between'>
                                    <div className='relative w-full h-[46px]'>
                                        <Image
                                            src={'/footer/jaipur-hawa-mahal.jpg'}
                                            alt={'Jaipur Hawa Mahal'}
                                            fill
                                            sizes='68px'
                                            className='object-cover object-top'
                                        />
                                    </div>
                                    <div className='w-full bg-[#BAE0F5] text-[#151337] text-[9px] font-extrabold tracking-wider text-center leading-[16px] uppercase'>
                                        JAIPUR
                                    </div>
                                </div>
                                <div className='min-w-0 flex-1'>
                                    <p className='text-[16px] font-bold tracking-wide uppercase text-white mb-1'>JAIPUR</p>
                                    <div className='text-sm text-white/95 leading-relaxed'>
                                        {basic_details?.basic_details[0].address1}
                                    </div>
                                </div>
                            </div>
                            <div className='w-[276px] ml-6'>
                                <Link target="_blank"
                                    rel="nofollow noreferrer"
                                    aria-label="view map" title="view map"
                                    href={'https://www.google.com/maps/place/W3Era/@26.8427364,75.7465518,17z/data=!3m1!4b1!4m6!3m5!1s0x396db5e07f400001:0x2cbf92fc1b9cc85e!8m2!3d26.8427364!4d75.7465518!16s%2Fg%2F11dxh7mg8z?entry=ttu&g_ep=EgoyMDI0MTEwNS4wIKXMDSoASAFQAw%3D%3D'}>
                                    <Image
                                        src={'/images/w3era-gmb-rating.webp'} // Ensure this path is correct
                                        alt={'W3era GMB Rating'}
                                        height={155}
                                        width={236}
                                        className='mt-7 rounded-xl'
                                    />
                                </Link>
                                <div>
                                    <div className='flex mt-5 justify-center text-yellow-500 gap-2 text-[24px]'>
                                        <IoIosStar />
                                        <IoIosStar />
                                        <IoIosStar />
                                        <IoIosStar />
                                        <IoIosStarHalf />
                                    </div>
                                    <div className='text-center'>W3era is rated 4.3 / 5 average from 187
                                        reviews on Google.</div>
                                </div>
                            </div>

                            <div className="mt-4 grid grid-cols-1 gap-3 text-white">
                                {contacts.map((item, index) => (
                                    <a
                                        key={index}
                                        href={item.href}
                                        aria-label={item.label}
                                        title={item.label}
                                        className="flex items-center gap-3 rounded-lg px-1 py-1 transition-colors hover:text-blue-300 min-w-0"
                                    >
                                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white">
                                            {item.icon}
                                        </span>
                                        <div className="min-w-0 flex-1 flex flex-col">
                                            {item.label && (
                                                <span className="whitespace-nowrap font-semibold leading-tight">
                                                    {item.label}
                                                </span>
                                            )}
                                            <span className="whitespace-nowrap break-keep text-sm text-white/80 tabular-nums">
                                                {item.phone}
                                            </span>
                                        </div>
                                    </a>
                                ))}
                            </div>
                            <div className='flex gap-2 items-center'>
                                <p className='text-[21px] flex  font-medium w-full mt-4 sm:border-b-2'>
                                    US Office </p><FaMinus className='mt-2 mx-2 sm:hidden' />
                            </div>
                            <div className='flex gap-4 mt-4 pb-3 items-start'>
                                <Image
                                    src={'/footer/us-office-badge.svg'}
                                    alt={'US Office Dallas'}
                                    width={68}
                                    height={68}
                                    className='w-[68px] h-[68px] rounded-full shrink-0 shadow-sm'
                                />
                                <div className='min-w-0 flex-1'>
                                    <p className='text-[16px] font-bold tracking-wide uppercase text-white mb-1'>USA (DALLAS)</p>
                                    <div className='text-sm text-white/95 leading-relaxed'>
                                        {basic_details?.basic_details[0].address2}
                                    </div>
                                </div>
                            </div>
                            {
                                basic_details?.basic_details[0].us_number &&
                                <a href={`tel:${basic_details?.basic_details[0].us_number}`} aria-label="contact us" title="contact us" className="flex gap-4 text-white justify-start items-center">
                                    <FaPhone className="text-[16px]" />
                                    <span className=''>{basic_details?.basic_details[0].us_number}
                                    </span>
                                </a>
                            }
                            
                        </div>
                    </div>
                    {/* <!-- From Uiverse.io by ElgyoshiMa91846 -->  */}
                    <Footercontact basic_details={basic_details} />
                </div>
                <div className="w-full border-t border-white/50 py-4 text-white text-center relative overflow-hidden ">
                    <div
                        className="footer-notice-marquee whitespace-nowrap font- text-lg tracking-wide uppercase"
                    >
                        <span className="text-black font-semibold">⚠️ Important Notice:</span> <span className="">Beware of Scams!</span> We are aware of fake messages and calls claiming to be from{" "}
                        <span className="font-semibold">W3era Search Marketing Agency</span>, offering paid work on a commission basis. If you receive such offers, <span className="text-black font-semibold">Do not respond</span> or make any payments!
                    </div>
                </div>

                <div className="w-full  border-t border-white/50 py-4">
                    <p className="text-white max-w-[95%] mx-auto text-[14px] text-center">Copyright © 2008-{new Date().getFullYear()} Powered by W3era Web Technology PVT Ltd</p>
                </div>
            </footer>
        </>
    )
}

export default Footer
