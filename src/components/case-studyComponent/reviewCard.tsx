"use client";
import Image from "next/image";
import Link from "next/link";
import Script from "next/script";

const ReviewsSlider = () => {
  const ArrowButton = ({
    onClick,
    direction,
  }: {
    onClick?: () => void;
    direction: "prev" | "next";
  }) => {
    return (
      <div onClick={onClick} className={`group cursor-pointer`}>
        <div className="relative z-10 p-2 rounded-full bg-white shadow-md mx-2">
          <div className="absolute inset-0 rounded-full bg-[#EF1649] opacity-100 group-hover:opacity-90 transition-all duration-300 z-0" />
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            className={`relative z-10 h-6 w-6 text-white transition-colors duration-300`}
            fill="currentColor"
          >
            <path
              d={direction === "prev" ? "M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z" : "M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"}
            />
          </svg>
        </div>
      </div>
    );
  };

  const slides = [
    [
      {
        id: 1,
        content: (
          <a 
            href='https://www.ambitionbox.com/overview/w3era-overview?utm_source=employer-dashboard&utm_campaign=w3era&utm_medium=badges'
            target="_blank"
            rel="noopener noreferrer"
            className="block h-full"
          >
            <Image
              src="https://employer.ambitionbox.com/api/badge/377128?badge-type=ratings"
              alt="AmbitionBox Rating"
              width={300}
              height={100}
              className="object-contain w-full h-full"
              unoptimized
            />
          </a>
        )
      },
      // {
      //   id: 2,
      //   content: (
      //     <div className="goodfirm-widget " 
      //       data-widget-type="goodfirms-widget-t4" 
      //       data-widget-pattern="simple-basic" 
      //       data-height="100" 
      //       data-company-id="11695"
      //     ></div>
      //   )
      // },
      {
        id: 2,
        content: (
          <div>
            <Link target="_blank" href="https://www.goodfirms.co/company/w3era-technologies">
            <Image src="/case-study/rating4.webp" className="mt-2" height={200} width={200} alt='rating' />
            </Link>
          </div>
        )
      },
      // {
      //   id: 3,
      //   content: (
      //     <div className="text-center h-full flex flex-col justify-center">
      //       <div className="text-[#1090D0] bg-[#1090D0]/10 font-bold text-sm mb-1 rounded-lg px-2 py-1 inline-block">
      //         4.8/5
      //       </div>
      //       <div className="font-semibold text-homeblack text-base">
      //         Google Reviews
      //       </div>
      //       <div className="text-[#585858] text-sm">
      //         320+ Reviews
      //       </div>
      //     </div>
      //   )
      // },
      // {
      //   id: 4,
      //   content: (
      //     <div className="text-center h-full flex flex-col justify-center">
      //       <div className="text-[#1090D0] bg-[#1090D0]/10 font-bold text-sm mb-1 rounded-lg px-2 py-1 inline-block">
      //         4.8/5
      //       </div>
      //       <div className="font-semibold text-homeblack text-base">
      //         Trustpilot
      //       </div>
      //       <div className="text-[#585858] text-sm">
      //         320+ Reviews
      //       </div>
      //     </div>
      //   )
      // }

      // {
      //   id: 5,
      //   content: (
      //     <div>
      //       <Link href="https://clutch.co/profile/w3era-web-technology">
      //       <Image src="/case-study/rating1.webp" className="mt-2" height={200} width={200} alt='rating' />
      //       </Link>
      //     </div>
      //   )
      // },
      {
        id: 3,
        content: (
          <div>
            <Link target="_blank" href="https://www.trustpilot.com/review/w3era.com">
            <Image src="/case-study/rating2.webp" className="mt-2" height={200} width={200} alt='rating' />
            </Link>
          </div>
        )
      },
      {
        id: 4,
        content: (
          <div>
            <Link target="_blank" href="https://clutch.co/profile/w3era-web-technology">
            <Image src="/case-study/rating3.webp" className="mt-2" height={200} width={200} alt='rating' />
            </Link>
          </div>
        )
      },
    ],

    // [
      
      // {
      //   id: 7,
      //   content: (
      //     <div>
      //       <Link href="https://clutch.co/profile/w3era-web-technology">
      //       <Image src="/case-study/rating3.webp" className="mt-2" height={200} width={200} alt='rating' />
      //       </Link>
      //     </div>
      //   )
      // },
      // {
      //   id: 8,
      //   content: (
      //     <div>
      //       <Image src="/case-study/rating4.webp" className="mt-2" height={200} width={200} alt='rating' />
      //     </div>
      //   )
      // }
    // ]
  ];

  return (
    <div className="lg:py-12 xl:py-20">
      <div className="w-[98%] xl:w-[95%] bg-white 2xl:w-[76%] rounded-xl lg:p-6 CluthRating mx-auto">
        <h2 className="text-homeblack text-center">
          Trusted by <span className="text-blue">2500+</span> Clients Worldwide
        </h2>
        <p className="text-homegrey text-center mt-3">
          We take pride in delivering top-notch digital marketing solutions, and
          our client&lsquos; feedback speaks for itself. With over 500+ reviews
          across platforms, our commitment to excellence is unmatched!
        </p>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-8 items-center">
          <div className="relative bg-[#D4ECF7] py-10 px-4 rounded-xl w-[95%] xl:w-[76%] mx-auto">

              {slides.map((slide, index) => (
                <div key={index}>
                  <div className="grid grid-cols-2 gap-6 p-4 h-full">
                    {slide.map((item) => (
                      <div
                        key={item.id}
                        className={`bg-white px-9 py-5 rounded-lg shadow-md h-full flex items-center justify-center`}
                      >
                        {item.content}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
          </div>

          <div className="flex justify-center">
            <Image
              src="/case-study/case-study-sideImage.webp"
              width={438}
              height={520}
              alt="Case Study"
              className="object-contain"
            />
          </div>
        </div>
      </div>
      
      
      <Script 
        src="https://assets.goodfirms.co/assets/js/widget.min.js" 
        strategy="afterInteractive" 
      />
    </div>
  );
};

export default ReviewsSlider;