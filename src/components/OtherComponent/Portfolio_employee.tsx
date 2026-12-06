"use client";
import React from "react";
import EmpSlider from "@/components/CommonComponent/employees/page";

export type Employee = {
    id: number;
    name: string;
    designation: string;
    image: string;
    image_alt: string;
    icon: string;
    icon_alt: string;
    is_featured: boolean;
    is_publish: boolean;
  };


function Portfolio_employee({props,employee}:any) {
  // console.log(props,"mjjjj");
  // console.log(employee,"rrrr");

  const departmentStrengths = props?.data?.attributes || 
  props?.attributes || 
  props || {
    title: "Department Strengths",
    card: []
  };

  const validatedEmployees = employee.map((emp: Employee) => ({
    ...emp,
    icon: emp.icon || "", 
    icon_alt: emp.icon_alt || ""
  })) as Employee[];
  
  return (
    <>
      <div className="flex items-center justify-center py-10 lg:py-20">
        <div className="flex flex-col items-center justify-center max-w-4xl text-center text-black gap-4">
          <h2 className=" text-homeblack">Meet Our Team</h2>
          <p className="text-homegrey text-lg md:text-xl">
            Behind every successful campaign at W3era is a team of strategic
            thinkers, creative minds, and technical experts—all working with one
            goal: delivering measurable digital growth for our clients.
          </p>
          <p className="text-homegrey text-lg md:text-xl">
            With over 200 in-house professionals across SEO, paid media,
            content, design, development, and analytics, we operate as an
            integrated growth partner—not just an agency.
          </p>
        </div>
      </div>
      <div className=" mb-8 lg:mb-20">
        <EmpSlider emp_data={validatedEmployees} />
      </div>

       
      <div className='max-w-6xl mx-auto px-4 py-10 lg:py-20'>
        <h2 className='text-center text-homeblack mb-10 lg:mb-16'>{departmentStrengths.title}</h2>
        
        {departmentStrengths.card && departmentStrengths.card.length > 0 ? (
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {departmentStrengths.card.map((item: any) => (
              <div key={item.id} className='bg-white p-6 rounded-lg shadow-md hover:shadow-lg'>
                {item.title_tags === "h3" ? (
                  <h3 className='text-xl font-semibold mb-3'>{item.title}</h3>
                ) : (
                  <h2 className='text-xl font-semibold mb-3'>{item.title}</h2>
                )}
                {item.description && (
                  <div 
                    className='text-homegrey' 
                    dangerouslySetInnerHTML={{ __html: item.description }} 
                  />
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-homegrey py-10">
            No department data available
          </p>
        )}
        
        <div className='mt-12 text-center'>
          <p className='text-xl italic font-medium text-homeblack'>
            &quot;We don&apos;t outsource. We execute everything in-house—with experts who are deeply invested in your success.&quot;
          </p>
        </div>
      </div>
    </>
  );
}

export default Portfolio_employee;
