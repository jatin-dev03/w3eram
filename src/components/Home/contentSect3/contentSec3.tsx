import Button from '@/components/CommonComponent/button';
import Image from "next/image";
import { LuExternalLink } from "react-icons/lu";


interface ContentItem {
  text: string;
  icon: string;
  linkText?: string;
  url?: string;
}

interface ContentData {
  drives: ContentItem[];
  experience: ContentItem[];
}

const staticData: ContentData = {
  drives: [
    {
      text: "Pushing boundaries to stay ahead of industry trends.",
      icon: "innovation"
    },
    {
      text: "Every campaign is backed by analytics and real insights.",
      icon: "data"
    },
    {
      text: "A workplace where talent thrives and ideas come to life.",
      icon: "collaboration"
    }
  ],
  experience: [
    {
      text: "A journey that inspires many marketers to achieve their dreams.",
      linkText: "Know about us",
      url: "https://www.w3era.com/about-us/",
      icon: "about"
    },
    {
      text: "Get an inside look at the team and work environment.",
      linkText: "Life at W3era",
      url: "https://www.w3era.com/life-at-w3era/",
      icon: "life"
    },
    {
      text: "Celebrating achievements in Search Engine Marketing.",
      linkText: "Our Awards & Recognitions",
      url: "https://www.w3era.com/about-us/awards/",
      icon: "awards"
    },
    {
      text: "Be part of a company that values growth and innovation.",
      linkText: "Careers",
      url: "https://www.w3era.com/career/",
      icon: "career"
    },
    {
      text: "A showcase of successful projects across industries.",
      linkText: "Our Portfolio",
      url: "https://www.w3era.com/portfolio/",
      icon: "portfolio"
    },
    {
      text: "The impact of our G.R.O.W.T.H. strategy on thousands of clients.",
      linkText: "Our Case Studies",
      url: "https://www.w3era.com/case-studies/",
      icon: "case"
    }
  ]
};

const ContentSection = () => {

  const content = staticData;


const getIcon = (type: string) => {
  switch (type) {
    case "innovation":
      return <Image src="/homePageIcons/Innovation%20%26%20Creativity.png" alt="Innovation" width={50} height={50} />;
    case "data":
      return <Image src="/homePageIcons/Data-Driven Strategies.png" alt="Data" width={50} height={50} />;
    case "collaboration":
      return <Image src="/homePageIcons/Collaboration%20%26%20Growth.png" alt="Collaboration" width={50} height={50} />;
    case "life":
      return <Image src="/homePageIcons/Life at W3era.png" alt="Life" width={50} height={50} />;
    case "awards":
      return <Image src="/homePageIcons/Our Awards.png" alt="Awards" width={50} height={50} />;
    case "career":
      return <Image src="/homePageIcons/Careers.png" alt="Career" width={50} height={50} />;
    case "portfolio":
      return <Image src="/homePageIcons/Our Portfolio.png" alt="Portfolio" width={50} height={50} />;
    case "case":
      return <Image src="/homePageIcons/Case Studies.png" alt="Case Studies" width={50} height={50} />;
    case "about":
      return <Image src="/homePageIcons/About Us.png" alt="About Us" width={50} height={50} />;
    default:
      return <Image src="/homePageIcons/default.png" alt="Default" width={50} height={50} />;
  }
};

  return (
    <div className="w-full max-w-304 mx-auto px-4 py-12">
      <div className="mb-16">
        <h4 className="text-[22px]! md:text-[24px]! lg:text-[30px]! 2xl:text-[38px]! font-black! mb-8 text-center text-gray-800">What Drives Us</h4>
        
        <div className="md:hidden space-y-4">
          {content.drives.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md flex items-start gap-4 transition-shadow hover:shadow-lg"
            >
              <div className="text-2xl mt-1">
                {getIcon(item.icon)}
              </div>
              <div>
              <p className="text-[16px]!  sm:text-[16px]! md:text-[18px]!  lg:text-[20px]!  xl:text-[20px]! font-semibold mb-3 text-[#1090D0]">
                {item.icon === 'innovation' ? 'Innovation & Creativity' : 
                 item.icon === 'data' ? 'Data-Driven Strategies' : 'Collaboration & Growth'}
              </p>
                <p className="text-gray-800">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {content.drives.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all flex flex-col items-center text-center"
            >
              <div className="text-4xl mb-4">
                {getIcon(item.icon)}
              </div>
              <h5 className="text-[14px]!  sm:text-[16px]! md:text-[18px]!  lg:text-[20px]!  xl:text-[20px]! font-bold mb-3 text-[#1090D0]">
                {item.icon === 'innovation' ? 'Innovation & Creativity' : 
                 item.icon === 'data' ? 'Data-Driven Strategies' : 'Collaboration & Growth'}
              </h5>
              <p className="text-gray-700">{item.text}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mb-16">
        <h3 className="text-[22px]! md:text-[24px]! lg:text-[30px]! 2xl:text-[38px]! font-black! mb-8 text-center text-gray-800">Explore More About the W3era Experience</h3>
        
        <div className="md:hidden space-y-4">
          {content.experience.map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md transition-shadow hover:shadow-lg"
            >
              <div className="flex items-start gap-4">
                <div className="text-2xl mt-1">
                  {getIcon(item.icon)}
                </div>
                <div>
                <h4 className="sm:text-[17px]! md:text-[18px]!  lg:text-[20px]!  xl:text-[20px]! font-semibold! mb-2! text-gray-800">
                    {item.icon === 'life' ? 'Life at W3era' : 
                     item.icon === 'awards' ? 'Our Awards' : 
                     item.icon === 'career' ? 'Careers' : 
                     item.icon === 'portfolio' ? 'Our Portfolio' : 
                     item.icon === 'case' ? 'Case Studies' : 'About Us'}
                  </h4>
                  <span className="text-gray-800 mt-2 mb-2!">{item.text}</span>
                  <a 
                    href={item.url} 
                    className="text-[#1090D0] font-medium flex items-center gap-1 hover:underline"
                  >
                    {item.linkText} <LuExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-2 gap-6">
          {content.experience.map((item, index) => (
            <div
              key={index}
              className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-all"
            >
              <div className="flex items-start gap-6">
                <div className="text-3xl mt-1">
                  {getIcon(item.icon)}
                </div>
                <div>
                  <span className="text-[14px]!  sm:text-[16px]! md:text-[18px]!  lg:text-[20px]!  xl:text-[20px]! font-semibold! mb-2! text-gray-800">
                    {item.icon === 'life' ? 'Life at W3era' : 
                     item.icon === 'awards' ? 'Our Awards' : 
                     item.icon === 'career' ? 'Careers' : 
                     item.icon === 'portfolio' ? 'Our Portfolio' : 
                     item.icon === 'case' ? 'Case Studies' : 'About Us'}
                  </span>
                  <p className="text-gray-600 mt-2 mb-4">{item.text}</p>
                  <a 
                    href={item.url} 
                    className="text-[#1090D0] font-medium flex items-center gap-2 hover:underline"
                  >
                    {item.linkText} <LuExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      
      <div className="mt-16 text-center">
        <h3 className="text-2xl md:text-3xl font-bold mb-6 text-gray-800">
          Want to work with the best in the industry?
        </h3>
        <p>
        <span className="inline-block"><Button href="https://www.w3era.com/career/" content="Join the W3era Team" /></span>
        </p>
      </div>
    </div>
  );
};

export default ContentSection;
