import React from 'react'
import {
    GlobalOutlined,
    LineChartOutlined,
    HeartOutlined,
    CheckOutlined,
  } from "@ant-design/icons";

function Portfoilo_KeyMetrics() {

    const metrics = [
        {
          category: "Global Impact",
          icon: <GlobalOutlined className="text-blue text-2xl" />,
          color: "text-blue-600 bg-blue-100",
          items: [
            "10,000+ Clients Served across 30+ countries",
            "3,500+ Active Campaigns across SEO, Paid Media, and Social",
            "200+ In-House Experts across SEO, PPC, Content, Design, and Analytics",
            "Presence: India, USA, UK, UAE, Australia, Canada"
          ]
        },
        {
          category: "Performance & Growth",
          icon: <LineChartOutlined className="text-blue text-2xl" />,
          color: "text-green-600 bg-green-100",
          items: [
            "Up to 300% Organic Traffic Growth within 6 months",
            "60% Avg. Cost per Lead Reduction through smart PPC management",
            "1st Page Google Rankings achieved for 85% of clients in 3–6 months",
            "3X–5X Return on Ad Spend (ROAS) across Google & Meta campaigns",
            "2.5X Avg. Engagement Rate Increase through Social Media Campaigns"
          ]
        },
        {
          category: "Client Success & Satisfaction",
          icon: <HeartOutlined className="text-blue text-2xl" />,
          color: "text-purple-600 bg-purple-100",
          items: [
            "92% Client Satisfaction Rate across all services",
            "85% Client Retention Rate year over year",
            "4.9/5 Average Review Rating on Clutch, Upwork, and Google",
            "ISO 9001:2015 Certified for quality and performance management"
          ]
        }
      ];

  return (
    <>
    <div className="w-full bg-gray-50 md:py-16 lg:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16 max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Key Metrics & Statistics
          </h2>
          <div className="w-20 h-1 bg-blue-600 mx-auto mb-6"></div>
          <p className="text-lg md:text-xl text-gray-600 mb-6">
            We don&apos;t believe in vanity metrics—we track what matters. Our data-driven approach ensures that every campaign is aligned with clear, measurable objectives.
          </p>
          <p className="text-lg font-medium text-blue-600">
            Here&apos;s a snapshot of what we&apos;ve accomplished:
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center mb-6">
                <div className="bg-gray-100 p-3 rounded-lg mr-4">
                  {metric.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-800">{metric.category}</h3>
              </div>

              <ul className="space-y-4">
                {metric.items.map((item, idx) => (
                  <li key={idx} className="flex items-start">
                    <div className="bg-blue-100 p-1 rounded-full mr-3 mt-1">
                      <CheckOutlined className="text-blue-600 text-xs" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-3xl mx-auto p-6 text-center">
          <blockquote className="text-xl italic text-gray-700">
          &quot;Our results speak louder than promises. Every number here reflects strategy, execution, and impact.&quot;
          </blockquote>
        </div>
      </div>
    </div>
    </>
  )
}

export default Portfoilo_KeyMetrics