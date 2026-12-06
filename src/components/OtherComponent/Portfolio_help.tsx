import React from 'react'
import { RocketOutlined, RiseOutlined, TeamOutlined, ShoppingCartOutlined, FacebookOutlined, LinkedinOutlined, ShopOutlined, UserOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import Image from 'next/image';


function Portfolio_help() {

    const solutions = [
        {
          title: "Starting Your Digital Journey",
          description: "We build your online presence from the ground up—strategy, branding, website, SEO, and ad setup—to help you launch with confidence.",
          // icon: <RocketOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/journey.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Website design", "Local SEO", "Branding", "Social profiles", "Google Business setup"]
        },
        {
          title: "Increasing Organic Website Traffic",
          description: "We drive qualified traffic by ranking you for the right keywords and optimising your content, site speed, and authority.",
          // icon: <RiseOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/increase_trafic.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["SEO audits", "Keyword mapping", "Technical fixes", "Content clusters", "Backlinks"]
        },
        {
          title: "Generating Qualified Leads",
          description: "Whether B2B or B2C, we attract high-intent prospects and move them through your funnel using precision-targeted campaigns.",
          // icon: <TeamOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/leads.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Google Ads", "Meta Ads", "CRO landing pages", "Lead magnets", "Funnel automation"]
        },
        {
          title: "Boosting E-commerce Revenue",
          description: "We help online stores grow fast through targeted traffic, high-converting pages, and dynamic remarketing strategies.",
          // icon: <ShoppingCartOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/e-commerce.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Ecommerce SEO", "Google Shopping Ads", "Shopify/WordPress builds", "Abandoned cart recovery"]
        },
        {
          title: "Expanding Social Media Reach",
          description: "We grow your presence across Facebook, Instagram, LinkedIn, and more—building a community that engages and buys.",
          // icon: <FacebookOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/social-media_reach.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Content calendars", "Reels", "Paid promotions", "Audience targeting", "Influencer outreach"]
        },
        {
          title: "Creating Brand Awareness",
          description: "We make sure your brand is seen, heard, and remembered—across search, display, social, and content channels.",
          // icon: <LinkedinOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/brand.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Display ads", "Content marketing", "Guest posting", "Brand positioning campaigns"]
        },
        {
          title: "Building a High-Performance Website or Store",
          description: "We create websites and ecommerce platforms that are not just beautiful—but fast, secure, SEO-optimised, and built to convert.",
          // icon: <ShopOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/website_tool.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Custom UI/UX", "WordPress & Shopify dev", "Speed optimisation", "Mobile-first design"]
        },
        {
          title: "Personal Branding & Thought Leadership",
          description: "We help entrepreneurs and professionals build digital authority through targeted PR, high-impact content, and personal website development.",
          // icon: <UserOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/leader.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Profile-based SEO", "LinkedIn marketing", "Digital PR", "Media mentions", "Blogs"]
        },
        {
          title: "Managing Online Reputation",
          description: "Protect your credibility and influence decisions with smart reputation-building strategies and proactive monitoring.",
          // icon: <SafetyCertificateOutlined className="w-8 h-8" />,
          icon:<Image src="/portfolio/reputation.png" alt="alt" width={32} height={32} className="w-8 h-8"  />,
          supports: ["Review generation", "Sentiment analysis", "Brand mentions monitoring", "Suppression of negative content"]
        }
      ];
    

  return (
    <>
    <div className="w-full bg-gray-50  md:py-16 lg:py-24">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            How We Help You in Your <span className='text-pink'>Digital Journey</span> 
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 mb-6">
            Every business has different goals. Whether you&apos;re starting from scratch or scaling at speed—we bring the right strategies, tools, and expertise to help you reach your next milestone.
          </p>
          <p className="text-lg font-medium text-blue-600">
            At W3era, we align our services with your business objectives, not the other way around.
          </p>
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-center mb-10 flex items-center justify-center">
            <span className="mr-3"></span> Your Goals & Our Solutions
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {solutions.map((solution, index) => (
              <div 
                key={index} 
                className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300 group"
              >
                <div className="flex items-center mb-4">
                  <div className=" mr-3 text-blue">
                    {solution.icon}
                  </div>
                  <h4 className="text-xl font-bold text-gray-800">{solution.title}</h4>
                </div>
                <p className="text-gray-600 mb-5 text-base">{solution.description}</p>
                
                <div className="border-t border-gray-200 pt-4">
                  <h5 className="text-base font-semibold text-gray-500 mb-3">Our Support:</h5>
                  <div className="flex flex-wrap gap-2">
                    {solution.supports.map((support, idx) => (
                      <span 
                        key={idx} 
                        className="bg-gray-200 text-homegrey text-sm font-medium px-3 py-1 rounded-full"
                      >
                        {support}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-3xl mx-auto  rounded-xl p-8 text-center">
          <blockquote className="text-xl italic text-gray-700 mb-4">
          &quot;No matter where you are in your digital journey—we help you take the next step, faster and smarter.&quot;
          </blockquote>
        </div>
      </div>
    </div>
    </>
  )
}

export default Portfolio_help