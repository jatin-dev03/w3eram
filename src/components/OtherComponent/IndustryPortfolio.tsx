'use client'
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { StyledWrapper } from '@/components/Styled';
import Image from 'next/image';

const IndustryPortfolio = ({ industries }: any) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const industryData = industries?.data?.attributes || industries?.attributes || industries || {
    title: "Industries We Serve in Digital Marketing",
    subtitle: "<p>W3era partners with industry-specific brands to deliver performance-driven digital marketing solutions.</p>",
    card: []
  };

  const extractClientsServed = (description: string) => {
    const hasClientsSection = description.includes("<strong>Clients Served:</strong>");
    if (!hasClientsSection) return { clients: [], cleanDescription: description };
  
    const parts = description.split(/<strong>Clients Served:<\/strong>/i);
    const beforeClients = parts[0];
    const clientsPart = parts[1] || '';
  
    const clients = clientsPart
      .replace(/<[^>]*>/g, '') 
      .split('\n') 
      .map(client => client.trim()) 
      .filter(client => client.length > 0);
  
    return {
      clients,
      cleanDescription: beforeClients
    };
  };

  return (
    <div className='w-full mb-8 border-b border-t-2 border-slate-200'>
      <div className="p-7 py-8 w-full lg:w-[95%] 2xl:w-[80%] mx-auto">
        <div
          className="flex justify-center gap-6 mb-16 items-center cursor-pointer"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          <h2 className="text-3xl font-bold text-homeblack">
          {industryData.title}
          </h2>
          <div className='bg-blue text-white p-2 rounded-lg'>
            {isExpanded ? <ChevronUp size={28} /> : <ChevronDown size={28} />}
          </div>
        </div>

        <StyledWrapper>
          <div className='text-homegrey text-center'>
          <div dangerouslySetInnerHTML={{ __html: industryData.subtitle }} />
          </div>
        </StyledWrapper>

        <motion.div 
          initial={false}
          animate={{ height: isExpanded ? 'auto' : 0, opacity: isExpanded ? 1 : 0 }}
          transition={{ duration: 0.3 }}
          className={`overflow-hidden mt-6`}
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {industryData.card.map((industry: any, index: number) => {
              const { clients, cleanDescription } = extractClientsServed(industry.description);
              return (
                <motion.div
                  key={industry.id || index}
                  className="p-6 bg-lightblue rounded-lg hover:shadow-sm duration-300 flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 50 }}
                  animate={{ opacity: isExpanded ? 1 : 0, y: isExpanded ? 0 : 50 }}
                  transition={{ delay: index * 0.1, duration: 0.2 }}
                  whileHover={{ scale: 1.05 }}
                >
                  {industry.icon && (
                    <div className="text-4xl mb-4">
                      <Image 
                        src={industry.icon} 
                        height={40} 
                        width={40} 
                        alt={industry.icon_alt || ''} 
                      />
                    </div>
                  )}
                  <h3 className="text-xl text-blue font-semibold">
                    {industry.title}
                  </h3>
                  <div 
                    className="mt-2 text-homeblack text-start" 
                    dangerouslySetInnerHTML={{ __html: cleanDescription }} 
                  />
                  {clients.length > 0 && (
                    <div className="mt-4 text-start text-homeblack w-full">
                      <p className='font-bold'>Clients Served:</p>
                      <ul className="text-start">
                        {clients.map((client: string, idx: number) => (
                          <li className='text-sm md:text-base ms-2' key={idx}>{client}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
          <p className='text-base mt-6'>Whatever your industry, we don’t just bring leads—we bring relevance, results, and ROI.</p>
        </motion.div>
      </div>
    </div>
  );
};

export default IndustryPortfolio;
