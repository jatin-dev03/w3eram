import React from "react";
import CommonBanner from "@/components/CommonComponent/Common-Banner";

function AcademyPage() {
  const audiences = [
    {
      title: "Job Seeker",
      description:
        "Are you tired of approaching companies and not getting any responses? Boost your career with our digital marketing certification courses",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
          />
        </svg>
      ),
    },
    {
      title: "Under-Grad Student",
      description:
        "Leverage your time and invest your enthusiasm in learning valuable courses from our experts. Plan your success like a pro!",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m.94 3.198l.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0112 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 016 18.719m12 0a5.971 5.971 0 00-.941-3.197m0 0A5.995 5.995 0 0012 12.75a5.995 5.995 0 00-5.058 2.772m0 0a3 3 0 00-4.681 2.72 8.986 8.986 0 003.74.477m.94-3.197a5.971 5.971 0 00-.94 3.197M15 6.75a3 3 0 11-6 0 3 3 0 016 0zm6 3a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0zm-13.5 0a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z"
          />
        </svg>
      ),
    },
    {
      title: "Working Professionals",
      description:
        "Enhance your CV with our expert-led courses. Open gateway for promotions and passive income, now.",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5m.75-9l3-3 2.148 2.148A12.061 12.061 0 0116.5 7.605"
          />
        </svg>
      ),
    },
    {
      title: "Business Owner",
      description:
        "Target more leads and attract the right consumers for your business through our certification courses.",
      icon: (
        <svg
          fill="none"
          stroke="currentColor"
          strokeWidth={1.5}
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 3v11.25A2.25 2.25 0 006 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0118 16.5h-2.25m-7.5 0h7.5m-7.5 0l-1 3m8.5-3l1 3m0 0l.5 1.5m-.5-1.5h-9.5m0 0l-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
          />
        </svg>
      ),
    },
  ];

  const courses = [
    {
      title: "Search Engine Optimization",
      duration: "45 days",
      rating: 4.5,
      reviews: "31k",
      description:
        "Skills you will gain: Keyword Research, On-Page SEO, Technical SEO, Content Creation, Link Building, Analytics and Reporting, Local SEO, Competitor Analysis, SEO Auditing, User Experience (UX) Optimization, Conversion Rate Optimization (CRO)",
    },
    {
      title: "Google Ads",
      duration: "45 days",
      rating: 4.8,
      reviews: "23k",
      description:
        "Skills you will gain: Campaign Structure and Setup, Ad Copywriting and Design, Budget Management, Audience Targeting and Segmentation, Performance Tracking and Analytics, Conversion Tracking, A/B Testing and Experimentation and much more",
    },
    {
      title: "CMS: WordPress & Shopify",
      duration: "45 days",
      rating: 4.6,
      reviews: "20k",
      description:
        "Skills you will gain: Theme Customization, Plugin Management, Content Creation, SEO, Performance Optimization, E-commerce Setup and Management, User Role and Permissions Management, Analytics Integration, Backup and Recovery and much more",
    },
    {
      title: "Front End Design (UI/UX)",
      duration: "45 days",
      rating: 4.4,
      reviews: "21k",
      description:
        "Skills you will gain: HTML Structure and Semantics, CSS Styling and Layout, Responsive Design, JavaScript Functionality, Bootstrap Framework, UI/UX Principles, Performance Optimization, Accessibility Best Practices, Prototyping, Wireframing and much more",
    },
    {
      title: "Social Media Marketing",
      duration: "45 days",
      rating: 4.7,
      reviews: "10k",
      description:
        "Skills you will gain: Content Creation and Curation, Audience Engagement, Platform-Specific Strategies, Paid Ad Campaigns, Analytics and Insights, Influencer Collaboration, Social Media Scheduling, Community Management, Performance Tracking and much more",
    },
    {
      title: "Digital Marketing Course",
      rating: 4.8,
      reviews: "12k",
      duration: "45 days",
      description:
        "Skills you will gain: Search Engine Optimization, Pay-Per-Click Advertising, Content Marketing, Social Media Marketing, Email Marketing, Analytics and Data Interpretation, Conversion Rate Optimization, Affiliate Marketing, Automation and much more",
    },
  ];

  const steps = [
    {
      number: "01",
      title: "Register",
      description:
        "Enroll on one of the highly rated courses on the internet, from our knowledge pantry. Choose what suits you the best. Unlock Knowledge.",
    },
    {
      number: "02",
      title: "Learn",
      description:
        "Start taking courses consistently, along with expert-crafted assignments, and become a valuable member of the W3era family by getting certified.",
    },
    {
      number: "03",
      title: "Excel",
      description:
        "With the earned skill and confidence, grab the best opportunities. Explore your learnings amid the busty and fast-paced market.",
    },
  ];

  return (
    <>
      <CommonBanner
        title={"Illustrate Your Success, Learn Digital Skills Now!"}
        description={
          "Convert your resume into a jobs magnet by diving yourself into expert-crafted courses.Digital Marketing Courses: Designed With Purpose!"
        }
        image={"/images/academy.png"}
        image_alt={"academy"}
        btntext={"Course Query"}
        btnlink={"contact-us"}
      />
      <section className="bg-blue py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Join our Free Google Ads Webinar
          </h2>
          <p className="text-white text-[20px] mb-8 max-w-3xl mx-auto">
            Discover how to create powerful ad campaigns that drive results.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {audiences.map((item, index) => (
              <AudienceCard key={index} {...item} />
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl text-homeblack md:text-3xl font-bold text-center mb-4">
            Our Courses: The Menu Of Digital Excellence
          </h2>
          <p className="text-gray-600 mb-8 text-center max-w-3xl mx-auto">
            Dive into our specialised courses covering the basics and advanced
            touchpoints to make you a way in today fast-paced corporate and
            business world. Tap into quality learning, now!
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course, index) => (
              <CourseCard key={index} {...course} />
            ))}
          </div>
        </div>
      </section>

      {/* Digital Marketing Toolkit Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-2xl text-homeblack md:text-3xl font-bold mb-4">
            Digital Marketing Toolkit: Your Digital Saviour
          </h2>
          <p className="text-gray-600 mb-8 max-w-3xl mx-auto">
            Master 50+ digital marketing platforms and tools used by digital
            marketing experts all over the world.Stand out from the crowd by
            decoding secret tips for these tools through our digital marketing
            courses.
          </p>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-white mb-4">
            How Our Academy Operates: A Tiny Guide
          </h2>
          <p className="text-white text-[18px] text-center mb-8 max-w-3xl mx-auto">
            Master 50+ digital marketing platforms and tools used by digital
            marketing experts all over the world.Stand out from the crowd by
            decoding secret tips for these tools through our digital marketing
            courses.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {steps.map((step, index) => (
              <StepCard key={index} {...step} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default AcademyPage;

const AudienceCard = ({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
}) => (
  <div className="bg-white p-6 rounded-lg hover:shadow-md lg:hover:scale-[1.1] duration-300 border-2 border-grey flex flex-col justify-center items-center">
    <div className="text-blue flex justify-center items-center w-12 h-12 mb-4">
      {icon}
    </div>
    <h3 className="text-[22px]! text-homeblack font-semibold mb-2">{title}</h3>
    <p className="text-[16px] text-gray-600">{description}</p>
  </div>
);

const CourseCard = ({ title, duration, description, rating, reviews }: any) => (
  <div className="bg-white p-6  hover:bg-lightblue rounded-lg hover:shadow-md  duration-300 border-2 border-grey">
    <h3 className="text-[22px]! text-homeblack font-semibold mb-2">{title}</h3>

    <p className="text-[18px] text-gray-600 mb-4">{description}</p>
    <div className="flex items-center gap-2 mb-4">
      <div className="flex">
        {" "}
        <svg
          className={`w-5 h-5 text-yellow-400`}
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      </div>
      <span className="text-[16px] text-blue font-medium">{rating}</span>
      <span className="text-[14px] text-gray-500">({reviews} reviews)</span>
    </div>
    <div className="flex items-center justify-between">
      <span className="text-[16px] text-blue">Duration: {duration}</span>
      {/* <button className="text-[16px] text-blue htransition-colors duration-200">
          Learn More
          <svg className="inline-block w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button> */}
    </div>
  </div>
);

const StepCard = ({
  number,
  title,
  description,
}: {
  number: string;
  title: string;
  description: string;
}) => (
  <div className="bg-white p-6 lg:hover:scale-[1.1] rounded-lg hover:shadow-md duration-300 border-2 border-grey">
    <span className="text-3xl font-bold text-blue mb-4 block">{number}</span>
    <h3 className="text-[22px]! text-homeblack font-semibold mb-2">{title}</h3>
    <p className="text-sm text-gray-600">{description}</p>
  </div>
);
