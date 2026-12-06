import { Useapi } from '@/helpers/apiContext'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import React from 'react'

import Image from 'next/image'

const MegaMenus = dynamic(() => import('./MegaMenus'), {
  loading: () => null,
  ssr: false,
})

const Index = ({ show  }: any) => {
  // const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { openDropdown  ,toggleDropdown } = Useapi();
  const showMegaMenus = openDropdown === 'ppc' || openDropdown === 'web-dev' || openDropdown === 'packages' || openDropdown === 'tool'
  const ctaClasses =
    'max-w-[180px] py-[8px] border-2 px-2 2xl:px-4 rounded-full flex items-center justify-center'
  // const toggleDropdown = (menu: string) => {
  //   setOpenDropdown(openDropdown === menu ? null : menu);
  // };
  return (
    <div className=' lg:flex gap-[10px] w-full justify-between 2xl:gap-3 py-3 items-center text-[17px] lg:text-[15px] bg-blu  xl:text-[15px]'>
      <div className={`lg:items-center font-medium ${show ? "flex flex-col" : "flex"}  gap-2 xl:gap-4 flex-1 justify-evenly`}>
        {/* SEO Dropdown */}
        
          <div className='flex lg:hidden gap-1 items-center mb-2 cursor-pointer'>
            <Link target='_blank' aria-label="Go to blog Page" title="Go to blog Page" href={'/blog'}>
              Blogs
            </Link>
          </div>
       
          <div className='flex lg:hidden gap-1 items-center cursor-pointer hover:text-pink '>
            <Link target='_blank' aria-label="Go to contact Page" title="Go to contact Page" href={'/contact-us'}>
              Contact us
            </Link>
          </div>
       
        {/* <Link target='_blank'  aria-label="Go to web story Page" title="Go to web story Page" href={'/web-stories'}>
          <div className='flex  lg:hidden gap-1 items-center cursor-pointer hover:text-pink '>
            Web Story
          </div>
        </Link> */}
        
        {/* <div className='flex gap-1 items-center'>
          <div onClick={() => toggleDropdown('seo')} onMouseOver={() => toggleDropdown('seo')} className={`flex  font-semibold  gap-1 items-center cursor-pointer hover:text-pink text-[16px ] ${openDropdown === 'seo' && "text-pink"}`}>
            SEO
          </div>
          <Image
            src={'/images/down-icon.svg'}
            width={14}
            height={11}
            alt={"w3era digital marketing company"}
            className={`cursor-pointer 2xl:w-[14px] w-[12px] transition-transform duration-300 ease-in-out ${openDropdown === 'seo' ? 'rotate-180' : ''}`}
          /> 
          </div>
        {openDropdown === 'seo' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className='absolute text-homegrey shadow-md text-[17px] w-[85%] lg:w-[95%] overflow-y-scroll lg:overflow-auto  max-h-[70vh] lg:h-fit
                  flex-wrap lg:flex-nowrap px-12 py-14 z-99999 top-20 left-10 bg-white justify-start lg:justify-around flex
                  gap-5  p-7 rounded-xl' onMouseLeave={() => toggleDropdown('')}>
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1, easings: ["easeIn", "easeOut"] }}
            >
              <div className='flex justify-start gap-2 items-center'>
                <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
                  <Image
                    src={'/images/h1.svg'}
                    alt={''}
                    height={54}
                    width={41}
                    className=" "
                  />
                </div>
                <p className='text-[22px] text-homeblack font-semibold'>Improve Your Organic Search</p>
              </div>
              <ul className='  flex flex-col mt-5 text-[15px]    gap-[5px]'>
                <Link target='_blank' className='hover:text-pink' href='/seo'><li>SEO (Search Engine Optimization)</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/'><li>SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/local-seo'><li>Local SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/on-page-seo'><li>On Page SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/off-page-seo'><li>Off Page SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/mobile-seo'><li>Mobile SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/smb-seo'><li>Small Business SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/ecommerce-seo'><li>Ecommerce SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/seo-audit'><li>SEO Audit                 </li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/technical-seo'><li> Technical SEO</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/seo-consulting'><li>SEO Consulting</li></Link>
              </ul>
            </motion.div>
            <div className='bg-[#DFF0F8]  hidden lg:block  w-[2px] min-h-full'>
            </div>
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, easings: ["easeIn", "easeOut"] }}>
              <div className='flex justify-start gap-2 items-center'>
                <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
                  <Image
                    src={'/images/h2.svg'}
                    alt={''}
                    height={54}
                    width={41}
                    className=""
                  />
                </div >
                <p className='text-[22px] text-homeblack font-semibold'>Increase Website Authority</p>
              </div>
              <ul className=' mt-5  text-[15px]  gap-[5px] flex flex-col '>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/link-building'><li>Link Building Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/guest-posting'><li>Guest Posting Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/article-submission'><li>Article Submission Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/citation-submissions'><li>Citation Submission</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/blog-commenting'><li>Blog Commenting Service</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/services/ecommerce-seo'><li>Ecommerce SEO Services</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/company/'><li>Seo Company</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo/pricing/'><li>Seo Pricing</li></Link>
              </ul>
            </motion.div>
            <div className='bg-[#DFF0F8]  hidden lg:block  w-[2px] min-h-full'>
            </div>
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, easings: ["easeIn", "easeOut"] }}>
              <div className='flex justify-start gap-2 items-center'>
                <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
                  <Image
                    src={'/images/h3.svg'}
                    alt={''}
                    height={54}
                    width={41}
                    className=""
                  />
                </div>
                <p className='text-[22px] text-homeblack font-semibold'>Our Free SEO Tools</p>
              </div>
              <ul className='  flex flex-col mt-5 text-[15px]  gap-[5px] '>
                <Link target='_blank' className='hover:text-pink' href='/seo-tools/backlink-maker'><li>Create Backlinks</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo-tools/website-seo-analyzer'><li>Website SEO Analyzer</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo-tools'><li>Free SEO Tools </li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo-tools/keyword-position-checker'><li>Keyword Position Checker</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo-tools/google-index-checker/'><li>Google Index Checker</li></Link>
                <Link target='_blank' className='hover:text-pink' href='/seo-tools/xml-sitemap-generator'><li>XML Sitemap Generator</li></Link>
              </ul>
            </motion.div>
            <div className='bg-[#DFF0F8]   hidden lg:block w-[2px] min-h-full'>
            </div>
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, easings: ["easeIn", "easeOut"] }}
              className='min-h-full lg:w-[20%] flex justify-center items-start  lg:items-center'>
              <div className='flex flex-col gap-3 justify-center items-center'>
                <p className='text-[20px] text-homeblack font-medium'>For More Information</p>
                <div className='w-fit' onClick={() => Router.push('/contact-us')}>
                  <Button content={'Contact Us'} />
                </div>
                <ClientsCount />
              </div>
            </motion.div>
          </motion.div>
        )} */}
  
        {/* Pay Per Click Dropdown */}

        <div className='flex gap-1 items-center'>
          <div onClick={() => toggleDropdown('ppc')} onMouseOver={() => toggleDropdown('ppc')} className={`flex  font-semibold  gap-1 items-center cursor-pointer hover:text-pink text-[16px ] ${openDropdown === 'ppc' && "text-pink"}`}>
            Search Engine Marketing</div>
          <Image
            src={'/images/down-icon.svg'}
            width={14}
            height={11}
            alt={"w3era digital marketing company"}
            className={`cursor-pointer 2xl:w-[14px] w-[12px] transition-transform duration-300 ease-in-out ${openDropdown === 'ppc' ? 'rotate-180' : ''}`}
          /></div>

        <div className='flex gap-1 items-center'>
          <div onClick={() => toggleDropdown('web-dev')} onMouseOver={() => toggleDropdown('web-dev')} className={`flex  font-semibold  gap-1 items-center cursor-pointer hover:text-pink text-[16px ] ${openDropdown === 'web-dev' && "text-pink"}`}>
            SEM-Optimised Web Solutions
          </div>
          <Image
            src={'/images/down-icon.svg'}
            width={14}
            height={11}
            alt={"w3era digital marketing company"}
            className={`cursor-pointer 2xl:w-[14px] w-[12px] transition-transform duration-300 ease-in-out ${openDropdown === 'web-dev' ? 'rotate-180' : ''}`}
          /></div>

        {/* Our Packages Dropdown */}
        <div className='flex gap-1 items-center'>
          <div onClick={() => toggleDropdown('packages')} onMouseOver={() => toggleDropdown('packages')} className={`flex  font-semibold  gap-1 items-center cursor-pointer hover:text-pink  ${openDropdown === 'packages' && "text-pink"}`}>
            Our Packages
          </div>
          <Image
            src={'/images/down-icon.svg'}
            width={14}
            height={11}
            alt={"w3era digital marketing company"}
            className={`cursor-pointer 2xl:w-[14px] w-[12px] transition-transform duration-300 ease-in-out ${openDropdown === 'packages' ? 'rotate-180' : ''}`}
          />
        </div>

        {/* SMM Dropdown */}
        <div onMouseOver={() => toggleDropdown('tool')}
                        onClick={() => toggleDropdown('tool')}

          className={`flex  font-semibold  gap-1 items-center cursor-pointer hover:text-pink text-[16px ] ${openDropdown === 'tool' && "text-pink"}`}>
          Tools 
          <Image
            src='/images/down-icon.svg'
            width={14}
            height={11}
            alt='w3era digital marketing company'
            className={`cursor-pointer 2xl:w-[14px] w-[12px] transition-transform duration-300 ease-in-out ${openDropdown === 'tool' ? 'rotate-180' : ''}`}
          />
        </div>
        {showMegaMenus && (
          <MegaMenus
            openDropdown={openDropdown}
            toggleDropdown={toggleDropdown}
          />
        )}
      </div>
      {/* Buttons */}
      <div className='flex gap-2 lg:gap-1 mt-2 lg:mt-0 flex-col lg:flex-row w-full md:w-fit justify-end'>
        <Link target='_blank' href={'https://meetings.hubspot.com/sakshi-jass?uuid=ae684c90-b22d-4aed-a972-4de20bef7f87'} className={`${ctaClasses} border-pinkdarker meeting-btn`}>
          <span className="meeting-text font-semibold text-pinkdarker ">Book a Meeting</span>
        </Link>
        <Link href='/get-a-free-quote' target='_blank' rel='noopener noreferrer' className={`${ctaClasses} bg-pinkdarker! border-pink meeting-btn1 w-fit block`}>
          <span className="meeting-text font-semibold text-sm ">Get a Proposal</span>
        </Link>
        {/* <button className=" hidden lg:flex items-center justify-center px-3 w-fit py-[11px] 2xl:py-3 text-white bg-pink hover:bg-pink-700 rounded-full transition duration-300">
      <span
        className="font-semibold text-[24px]"
        style={{
          animation: "shake 0.5s ease-in-out infinite",
          display: "inline-block",
        }}
      >
      <Link
  href={`tel:${
    basic_details?.basic_details[0]?.country === 'US'
      ? basic_details?.basic_details[0]?.us_number
      : basic_details?.basic_details[0]?.phonenumber
  }`}
>
  <BiSolidPhoneCall />
</Link>
      </span>
    </button> */}
        {/* </Link> */}
      </div>
    </div>
  )
}

export default Index
