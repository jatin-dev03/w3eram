import React from "react";
import Link from "next/link";
import Button from "@/components/CommonComponent/button";
import Image from "next/image";

const W3eraAcademy = () => {
  return (
    <div className="w-full bg-gray-50 py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            🎓 W3era <span className="text-blue-600">Academy</span>
          </h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto mb-6"></div>
          <p className="text-xl md:text-2xl font-semibold text-gray-700">
            Upskilling the Next Generation of Digital Marketers
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16 text-center">
          <p className="text-lg md:text-xl text-gray-600 leading-relaxed">
            W3era Academy is our dedicated learning platform offering practical,
            industry-aligned digital marketing education. Designed for students,
            job seekers, and working professionals, the academy delivers
            real-world skills backed by live projects and mentorship from active
            industry experts.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-xl p-6 border-lightblue border-2 hover:shadow-lg transition-shadow duration-300 md:block flex justify-center items-center flex-col">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Image src="/portfolio/education.png" alt="alt" width={48} height={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Certified Courses
            </h3>
            <p className="text-gray-600">
              In SEO, Google Ads, Social Media, and more
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-lightblue border-2 hover:shadow-lg transition-shadow duration-300 md:block flex justify-center items-center flex-col">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Image src="/portfolio/traning.png" alt="alt" width={48} height={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Practical Training
            </h3>
            <p className="text-gray-600">On live projects (not just theory)</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-lightblue border-2 hover:shadow-lg transition-shadow duration-300 md:block flex justify-center items-center flex-col">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Image src="/portfolio/45-intern.png" alt="alt" width={48} height={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              45-Day Internship
            </h3>
            <p className="text-gray-600">Programs for hands-on experience</p>
          </div>

          <div className="bg-white rounded-xl p-6 border-lightblue border-2 hover:shadow-lg transition-shadow duration-300 md:block flex justify-center items-center flex-col">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Image src="/portfolio/palacement.png" alt="alt" width={48} height={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Placement Support
            </h3>
            <p className="text-gray-600">
              With digital agencies and partner companies
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border-lightblue border-2 hover:shadow-lg transition-shadow duration-300 md:block flex justify-center items-center flex-col">
            <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
            <Image src="/portfolio/flxible.png" alt="alt" width={48} height={48} />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">
              Flexible Learning
            </h3>
            <p className="text-gray-600">
              Offline classes + recorded video access
            </p>
          </div>
        </div>

        <div className="text-center">
          <div className=" rounded-xl p-8 mb-8 max-w-4xl mx-auto">
            {/* <h3 className="text-2xl font-bold text-gray-800 mb-4">Explore Courses: <span className="text-blue-600">academy.w3era.com</span></h3> */}
            <p className="text-gray-600 mb-6 italic">
            &quot;We don&apos;t just do digital—we teach it. And we hire from our own
              classrooms.&quot;
            </p>
            <div className="flex justify-center items-center">
              <Button href="https://academy.w3era.com" target="_blank" rel="noopener noreferrer" content={"Discover Our Courses"} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default W3eraAcademy;
