"use client"

import ClientsCount from '@/components/CommonComponent/ClientsCount'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { GoArrowUpRight } from 'react-icons/go'

interface MegaMenusProps {
  openDropdown: string | null
  toggleDropdown: (menu: string) => void
}

export default function MegaMenus({ openDropdown, toggleDropdown }: MegaMenusProps) {
  const ctaClasses =
    'text-pinkdarker text-[14px] lg:text-[16px] 2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4 border-lightpink border-2 font-medium group hover:bg-lightpink transition-all duration-300'

  if (openDropdown === 'ppc') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='shadow-md absolute text-homegrey text-[17px] w-[85%] lg:w-[95%] overflow-y-scroll lg:overflow-auto max-h-[74vh] lg:h-fit flex-wrap lg:flex-nowrap px-12 py-14 z-99999 top-20 left-10 bg-white justify-start lg:justify-around flex gap-5 p-7 rounded-xl'
        onMouseLeave={() => toggleDropdown('')}
      >
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.1, easings: ["easeIn", "easeOut"] }}
        >
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h6.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Search Engine Optimization (SEO)</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px]'>
            <Link target='_blank' className='hover:text-pink' href='/seo'><li>SEO (Search Engine Optimization)</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/'><li>SEO Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/on-page-seo/'><li>On Page SEO Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/off-page-seo/'><li>Off Page SEO Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/mobile-seo/'><li>Mobile SEO Services</li></Link>
           <Link target="_blank" href={'/seo/services/guest-posting'}><li className="hover:text-pink cursor-pointer ">Guest Posting Services</li></Link>
            {/* <Link target='_blank' className='hover:text-pink' href='/seo/services/usa/'><li>SEO Services USA</li></Link> */}
            <Link target='_blank' className='hover:text-pink' href='/seo/services/ai-seo/'><li>AI SEO Services</li></Link>
            {/* <Link target='_blank' className='hover:text-pink' href='/seo/company/'><li>Seo Company</li></Link>
           
            <Link target='_blank' className='hover:text-pink' href='/seo/services/technical-seo/'><li>Technical SEO Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/local-seo/'><li>Local SEO Services</li></Link> */}
            <Link target='_blank' className='hover:text-pink' href='/seo/services/gmb-management/'><li>GMB Optimization Services</li></Link>
            {/* 
            <Link target='_blank' className='hover:text-pink' href='/seo/services/smb-seo/'><li>Small Business SEO Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/ecommerce-seo/'><li>Ecommerce SEO Services</li></Link> */}
            <Link target='_blank' className='hover:text-pink' href='/seo/services/seo-audit/'><li>SEO Audit Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/seo-consulting/'><li>SEO Consulting Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/link-building/'><li>Link Building Services</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2, easings: ["easeIn", "easeOut"] }}
        >
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h5.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Search Engine Marketing (SEM)</p>
          </div>
          <ul className='mt-5 text-[15px] gap-[5px] flex flex-col rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/sem/'><li>Search Engine Marketing (SEM)</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/sem/services/'><li>SEM Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/sem/services/google-shopping-ads/'><li>Google Shopping Ads Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/sem/services/google-ads-services/'><li>Google Ads Service</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/conversion-rate-optimization/'><li>Conversion Rate Optimization</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/sem/services/search-engine-reputation-management/'><li>Reputation Management Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/blog/ppc/40-ppc-tools-for-any-task/'><li>PPC Tools</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/google-ads-services/'><li>PPC Case study</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3, easings: ["easeIn", "easeOut"] }}
        >
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h4.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Learn About Us</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px] rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/case-study'><li>SEO Case study</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/our-client-list'><li>Our Clients</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, easings: ["easeIn", "easeOut"] }}
          className='min-h-full lg:w-[20%] flex justify-center items-start lg:items-center'
        >
          <div className='flex flex-col gap-3 justify-center items-center'>
            <p className='text-[20px] text-homeblack font-medium'>For More Information</p>
            <Link href='/contact-us' className={ctaClasses}>
              <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
              </span>
              <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                Contact Us
              </span>
            </Link>
            <ClientsCount />
          </div>
        </motion.div>
      </motion.div>
    )
  }

  if (openDropdown === 'web-dev') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='shadow-md absolute text-homegrey text-[17px] w-[72%] lg:w-[62%] lg:h-fit overflow-y-scroll lg:overflow-auto max-h-[70vh] flex-wrap lg:flex-nowrap px-10 py-12 z-99999 top-20 left-1/2 -translate-x-1/2 bg-white justify-start lg:justify-around flex gap-5 p-7 rounded-xl'
        onMouseLeave={() => toggleDropdown('')}
      >
        {/* <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h14.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Web Development Services</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px]'>
            <Link target='_blank' className='hover:text-pink' href='/web-development-services'><li>Web Development Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/magento-web-development-services'><li>Magento Web Development</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/laravel-development-services'><li>Laravel Development Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/custom-php-development-services-company'><li>PHP Development Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/asp-dot-net-development-services'><li>ASP Dot Net Development Services</li></Link>
          </ul>
        </motion.div> */}
        {/* <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div> */}
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h15.svg'} alt={'w3era'} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Web Design Development</p>
          </div>
          <ul className='mt-5 text-[15px] gap-[5px] flex flex-col rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/web-development-services'><li>Web Development Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/web-design-services'><li>Web Design Services</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/wordpress-development-services'><li>WordPress Development</li></Link>
            {/* <Link target='_blank' className='hover:text-pink' href='/logo-design-services'><li>Logo Design</li></Link> */}
            <Link target='_blank' className='hover:text-pink' href='/mobile-responsive-designing-services'><li>Mobile Responsive Website</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/services/technical-seo/website-speed-optimization'><li>Website Speed Optimization</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h16.svg'} alt={'w3era'} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Learn About Us</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px] rounded-lg'>
            {/* <Link target='_blank' className='hover:text-pink' href='/case-study'><li>SEO Case Studies</li></Link> */}
            <Link target='_blank' className='hover:text-pink' href='/testimonials'><li>Client Testimonials</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/blog'><li>Read Our Super Blogs</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/blog/seo/website-migration-guide-boost-seo'><li>Website Migration Guide</li></Link>
           <Link target='_blank' className='hover:text-pink' href='/blog/website-development/free-wordpress-website-migration-plugins'><li>Website Migration Plugins</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4, easings: ["easeIn", "easeOut"] }}
          className='min-h-full lg:w-[20%] flex justify-center items-start lg:items-center'
        >
          <div className='flex flex-col gap-3 justify-center items-center'>
            <p className='text-[20px] text-homeblack font-medium'>For More Information</p>
            <Link href='/contact-us' className={ctaClasses}>
              <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full border-lightpink border transform transition-transform duration-300 group-hover:bg-pinkdarker group-hover:rotate-45 group-hover:translate-x-2">
                <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
              </span>
              <span className="transform pr-4 md:pr-6 text-left transition-transform duration-300 group-hover:translate-x-2">
                Contact Us
              </span>
            </Link>
            <ClientsCount />
          </div>
        </motion.div>
      </motion.div>
    )
  }

  if (openDropdown === 'packages') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='shadow-md absolute text-homegrey text-[17px] w-[85%] lg:w-[95%] lg:h-fit overflow-y-scroll lg:overflow-auto max-h-[70vh] flex-wrap lg:flex-nowrap px-12 py-14 z-99999 top-20 left-10 bg-white justify-start lg:justify-around flex gap-5 p-7 rounded-xl'
        onMouseLeave={() => toggleDropdown('')}
      >
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h10.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Increase Your Traffic With SEO</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px]'>
            <Link target='_blank' className='hover:text-pink' href='/seo/pricing/seo-packages/'><li>SEO Packages</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/pricing/ecommerce-seo-packages/'><li>Ecommerce Seo Packages</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo/pricing/local-seo-packages/'><li>Local SEO Packages</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/guest-posting-service-packages'><li>Guest Posting Service Packages</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/link-building-packages'><li>Link Building Packages</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h12.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Paid & Social Media Marketing</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px] rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/orm-packages'><li>Online Reputation Management Packages</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/ppc-services-packages'><li>PPC Service Packages</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/cro-packages'><li>Conversion Rate Optimization Packages</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/sem/packages'><li>SEM Packages</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h13.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Modern Technology Web Development</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px] rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/web-development-package'><li>Web Development Packages </li></Link>
            <Link target='_blank' className='hover:text-pink' href='/content-marketing-packages'><li>Content Marketing Packages </li></Link>
          </ul>
        </motion.div>
      </motion.div>
    )
  }

  if (openDropdown === 'tool') {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className='shadow-md absolute text-homegrey w-[85%] lg:w-[95%] overflow-y-scroll lg:overflow-auto max-h-[70vh] lg:h-fit flex-wrap lg:flex-nowrap text-[17px] px-12 py-14 z-99999 top-20 left-10 bg-white justify-start lg:justify-around flex gap-5 p-7 rounded-xl'
        onMouseLeave={() => toggleDropdown('')}
      >
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.1, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h7.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>SEO Analysis and Optimization</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px]'>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools'><li>All SEO Tools</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/website-seo-analyzer'><li>Website SEO Analyzer</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/keywords-research-tool'><li>Keywords Research Tool</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/meta-tags-analyzer/'><li>Meta Tags Analyzer</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/code-to-text-ratio-checker/'><li>Code to Text Ratio Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/keyword-density-checker/'><li>Keyword Density Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/keyword-position-checker/'><li>Keyword Ranking Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/keywords-suggestion-tool/'><li>Keywords Suggestion Tool</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/mozrank-checker/'><li>Mozrank Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/alexa-rank-checker/'><li>Alexa Rank Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/online-ping-website-tool/'><li>Online Ping Website Tool</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/google-index-checker/'><li>Google Index Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/spider-simulator/'><li>Search Engine Spider Simulator</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.2, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h8.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Website Performance and Technical</p>
          </div>
          <ul className='mt-5 text-[15px] gap-[5px] flex flex-col rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/server-status-checker/'><li>Server Status Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/page-size-checker/'><li>Page Size Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/pagespeed-insights-checker/'><li>Page Speed Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/www-redirect-checker/'><li>Redirect Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/google-cache-checker/'><li>Google Cache Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/google-malware-checker/'><li>Google Malware Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/blacklist-lookup/'><li>Blacklist Lookup</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/robots-txt-generator/'><li>Robots.txt Generator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/xml-sitemap-generator/'><li>XML Sitemap Generator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/url-rewriting-tool/'><li>URL Rewriting Tool</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/online-md5-generator/'><li>Online MD5 Generator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/url-encoder-decoder/'><li>URL Encoder / Decoder</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.3, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h9.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Content and Link Building</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px] rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/plagiarism-checker/'><li>Plagiarism Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/readability-checker//'><li>Readablity Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/word-counter/'><li>Word Counter</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/article-rewriter/'><li>Article Rewriter</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/meta-tag-generator/'><li>Meta Tag Generator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/backlink-maker/'><li>Backlink Generator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/broken-links-finder/'><li>Broken Links Finder</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/backlink-checker/'><li>Backlink Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/link-analyzer-tool/'><li>Link Analyzer</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/website-screenshot-generator/'><li>Website Screenshot Generator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/get-source-code-of-webpage/'><li>Get Source Code of Webpage</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/link-price-calculator/'><li>Link Price Calculator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/webpage-screen-resolution-simulator/'><li>Webpage Screen Resolution Simulator</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/website-links-count-checker/'><li>Website Link Count Checker</li></Link>
          </ul>
        </motion.div>
        <div className='bg-[#DFF0F8] hidden lg:block w-[2px] min-h-full'></div>
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ delay: 0.4, easings: ["easeIn", "easeOut"] }}>
          <div className='flex justify-start gap-2 items-center'>
            <div className='bg-lightblue w-[80px] h-[80px] justify-center items-center flex rounded-lg'>
              <Image src={'/images/h9.svg'} alt={''} height={54} width={41} className="" />
            </div>
            <p className='text-[22px] text-homeblack font-semibold'>Domain and IP Checker</p>
          </div>
          <ul className='flex flex-col mt-5 text-[15px] gap-[5px] rounded-lg'>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/domain-authority-checker/'><li>Domain Authority Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/page-authority-checker/'><li>Page Authority Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/domain-age-checker/'><li>Domain Age Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/domain-hosting-checker/'><li>Domain Hosting Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/find-dns-records/'><li>Find DNS Records</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/my-ip-address/'><li>My IP Address</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/domain-into-ip/'><li>Domain into IP Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/class-c-ip-checker/'><li>Class C IP Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/whois-checker/'><li>Whois Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/suspicious-domain-checker/'><li>Suspicious Domain Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/what-is-my-browser/'><li>What is my Browser</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/reverse-ip-domain-checker/'><li>Reverse IP Domain Checker</li></Link>
            <Link target='_blank' className='hover:text-pink' href='/seo-tools/email-privacy/'><li>Email Privacy</li></Link>
          </ul>
        </motion.div>
      </motion.div>
    )
  }

  return null
}
