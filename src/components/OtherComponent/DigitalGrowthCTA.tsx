import React from 'react';
import Link from 'next/link';
import Button from '@/components/CommonComponent/button';

const DigitalGrowthCTA = () => {
  return (
    <div className="w-full bg-blue py-12 lg:py-20 text-white mb-14 md:mb-28">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
             Let&apos;s Build Your <span className="text-blue-300">Digital Growth</span> Together
          </h2>
          <div className="w-20 h-1 bg-blue-400 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl font-semibold">
            You&apos;ve seen the results. You&apos;ve read the success stories. Now, it&apos;s time to create your own.
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16 text-center">
          <p className="text-lg md:text-xl leading-relaxed mb-8">
            Whether you&apos;re looking to dominate search results, scale paid campaigns, 
            improve website performance, or train your in-house team—we have the strategy, 
            the team, and the tools to deliver.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          
          <div className="bg-white/10 backdrop-blur-xs rounded-xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-phone-icon lucide-phone"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
               Ready to get started?
            </h3>
            <p className="text-lg mb-8">
              Book your free digital growth consultation today.<br />
              Let&apos;s discuss your goals, challenges, and opportunities—no obligation, just value.
            </p>

            <div className="mb-8">
              <h4 className="text-xl font-semibold mb-4 flex items-center">
                Contact Us
              </h4>
              <ul className="space-y-2">
                <li className="flex items-start">
                  {/* <span className="mr-2">🌐</span> */}
                  <span>Website: <Link href="https://www.w3era.com" className="underline hover:text-blue-300">www.w3era.com</Link></span>
                </li>
                <li className="flex items-start">
                  {/* <span className="mr-2">✉️</span> */}
                  <span>Email: <Link href="mailto:sales@w3era.com" className="underline hover:text-blue-300">sales@w3era.com</Link></span>
                </li>
                <li className="flex items-start">
                  {/* <span className="mr-2">📱</span> */}
                  <span>Phone: <Link href="tel:+917073197281" className="underline hover:text-blue-300">+91-7073197281</Link></span>
                </li>
                <li className="flex items-start">
                  {/* <span className="mr-2">🏢</span> */}
                  <span>Head Office: Jaipur, India</span>
                </li>
                <li className="flex items-start">
                  {/* <span className="mr-2">🇺🇸</span> */}
                  <span>US (Virtual Office): Dallas, Texas</span>
                </li>
              </ul>
            </div>

            <div className="text-center">
              <Button href="https://meetings.hubspot.com/sakshi-jass?uuid=ae684c90-b22d-4aed-a972-4de20bef7f87" target="_blank" rel="noopener noreferrer" 
                  content={'Schedule a Strategy Session →'} 
                  className="bg-white text-blue-900 hover:bg-blue-100 font-semibold"
                />
            </div>
          </div>

          
          <div className="bg-white/10 backdrop-blur-xs rounded-xl p-8 border border-white/20">
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-briefcase-business-icon lucide-briefcase-business"><path d="M12 12h.01"/><path d="M16 6V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><path d="M22 13a18.15 18.15 0 0 1-20 0"/><rect width="20" height="14" x="2" y="6" rx="2"/></svg>
             Beyond our Portfolio:
            </h3>
            
            <div className="space-y-6">
              <Link 
                href="https://wranker.com/" 
                className="block bg-white/20 hover:bg-white/30 rounded-lg p-4 transition-colors duration-300"
              >
                <div className="flex items-center">
                  <div className="bg-blue-400 p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">View Our SEO Tools →</h4>
                    <p className="text-sm opacity-80">Powerful analytics to drive your search performance</p>
                  </div>
                </div>
              </Link>

              <Link 
                href="https://academy.w3era.com" 
                className="block bg-white/20 hover:bg-white/30 rounded-lg p-4 transition-colors duration-300"
              >
                <div className="flex items-center">
                  <div className="bg-blue-400 p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path d="M12 14l9-5-9-5-9 5 9 5z" />
                      <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">Explore W3era Academy →</h4>
                    <p className="text-sm opacity-80">Upskilling the next generation of marketers</p>
                  </div>
                </div>
              </Link>

              <Link 
                href="/case-studies" 
                className="block bg-white/20 hover:bg-white/30 rounded-lg p-4 transition-colors duration-300"
              >
                <div className="flex items-center">
                  <div className="bg-blue-400 p-3 rounded-lg mr-4">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xl font-semibold">Download Full Case Studies →</h4>
                    <p className="text-sm opacity-80">Detailed results from our client success stories</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DigitalGrowthCTA;