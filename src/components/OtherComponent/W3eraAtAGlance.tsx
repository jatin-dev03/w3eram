import Image from "next/image";
import { FaCheckCircle, FaGlobe, FaChartBar, FaRocket, FaArrowDown, FaMapMarkerAlt, FaUsers, FaAward } from "react-icons/fa";

export default function W3eraAtAGlance() {
  return (
    <section className="bg-linear-to-b/srgb bg-white py-2 px-4 md:px-10">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-blue-700 mb-6">
            W3era at a Glance
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          <Highlight icon={<Image src="/portfolio/15-year.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="15+ Years of Experience in Digital Marketing Excellence" color="text-blue" />
          <Highlight icon={<Image src="/portfolio/globle.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="10,000+ Clients Served in 30+ Countries" color="text-blue" />
          <Highlight icon={<Image src="/portfolio/increase_trafic.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="3,500+ Campaigns Actively Managed Across SEO, Ads, and Social" color="text-blue" />
          <Highlight icon={<Image src="/portfolio/growth.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="300% Average Organic Growth Within 6 Months" color="text-blue" />
          <Highlight icon={<Image src="/portfolio/cpl.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="Up to 60% CPL Reduction in Paid Campaigns" color="text-blue" />
          <Highlight icon={<Image src="/portfolio/presence.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="Presence: India | USA | UK | UAE | Australia | Canada" color="text-blue" />
          <Highlight icon={<Image src="/portfolio/700+.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="700+ In-House Experts (SEO, PPC, Content, Design, Analytics)" color="text-blue" />
          <Highlight icon={<Image src="/portfolio/brand.png" alt="alt" width={36} height={36} className="w-12 h-12"  />} text="Awarded: Google Partner | Clutch Top B2B Agency | ISO Certified" color="text-blue" />
        </div>


        <div className="mt-20 space-y-6 max-w-5xl mx-auto text-center">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Founded in 2008, W3era has evolved from a specialist SEO agency into a globally trusted, full-service digital marketing powerhouse. With over 15 years of industry leadership, we have consistently empowered businesses of all sizes—startups, SMBs, and enterprises—to unlock meaningful growth across digital channels.
          </p>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Headquartered in Jaipur, India, and with a virtual presence in Dallas, USA, our reach extends across the UK, UAE, Australia, Canada, and Asia-Pacific, serving over 10,000 clients in 30+ countries.
          </p>
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            We don’t just run campaigns—we build long-term partnerships rooted in performance, strategy, and transparency. Our team of 200+ in-house experts blends deep domain knowledge with data intelligence to craft customised solutions that drive visibility, leads, and revenue.
          </p>
        </div>

        
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg">
            <h3 className="text-xl font-bold text-blue-700 mb-4">Our Mission</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              To drive measurable digital growth for businesses globally through strategic, ethical, and data-driven marketing solutions.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg">
            <h3 className="text-xl font-bold text-blue-700 mb-4">Our Vision</h3>
            <p className="text-gray-600 text-base leading-relaxed">
              To be the most trusted digital growth partner worldwide—known for performance, innovation, and client success.
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-md hover:shadow-lg">
            <h3 className="text-xl font-bold text-blue-700 mb-4">Core Values</h3>
            <p className="text-gray-600 text-justify text-base leading-relaxed">
              <span className="text-homeblack font-medium">Integrity:</span> We deliver what we promise, with complete transparency.<br />
              <span className="text-homeblack font-medium">Innovation:</span> We stay ahead of trends to bring clients competitive advantage.<br />
              <span className="text-homeblack font-medium">Customer Success:</span> Your growth is our purpose.<br />
              <span className="text-homeblack font-medium">Agility:</span> We adapt fast to dynamic market conditions.<br />
              <span className="text-homeblack font-medium">Data-Driven Execution:</span> Every decision is backed by analytics and insights.
            </p>
          </div>
        </div>

        
        <div className="my-16 text-center max-w-3xl mx-auto">
          <p className="italic text-gray-700 text-xl md:text-2xl">
            “At W3era, we’re not just a digital marketing agency. We’re your extended growth team.”
          </p>
        </div>
      </div>
    </section>
  );
}

interface HighlightProps {
  icon: React.ReactNode;
  text: string;
  color: string;
}

const Highlight = ({ icon, text, color }: HighlightProps) => (
  <div className="flex flex-col items-center text-center p-6 bg-white rounded-2xl shadow-md hover:shadow-2xl transition">
    <div className={`text-4xl mb-4 ${color}`}>
      {icon}
    </div>
    <p className="text-gray-700 text-base md:text-lg leading-relaxed">{text}</p>
  </div>
);