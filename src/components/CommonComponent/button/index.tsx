import React from 'react'
import Link from 'next/link'
import { GoArrowUpRight } from 'react-icons/go'

// Preserve the existing visual classes for both navigation and actions.
const button = ({content, href, className: _className, htmlType, type, ...props}:any) => {
  const Component = href !== undefined ? Link : 'button'
  const elementProps = href !== undefined
    ? { href, ...props }
    : { ...props, type: htmlType || (['button', 'submit', 'reset'].includes(type) ? type : undefined) }
  return (
    <Component {...elementProps} className={`text-pinkdarker text-[14px]  lg:text-[16px]  2xl:text-[18px] bg-white gap-3 flex items-center rounded-full p-[2px] mb-4  border-lightpink border-[2px]
    font-medium  group hover:bg-lightpink transition-all duration-300`}>
             <span className="min-w-[45px] h-[45px] flex bg-lightpink justify-center items-center rounded-full
           border-lightpink border-[1px] transform transition-transform duration-300 group-hover:bg-pinkdarker  group-hover:rotate-45 group-hover:translate-x-2">
                 <GoArrowUpRight className="-rotate 45 group-hover:text-white text-[28px] text-pinkdarker" />
             </span>
             <span className="transform pr-4 md:pr-6 text-left transition-transform  duration-300 group-hover:translate-x-2">
                 {content} 
                 </span>
    </Component>
  )
}
export default button