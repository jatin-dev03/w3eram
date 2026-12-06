"use client"

import { Popover } from "antd"
import Link from "next/link"
import { MdBusinessCenter, MdTrendingUp, MdWifiCalling3 } from "react-icons/md"
import { TbSchool } from "react-icons/tb"
import { usePathname } from "next/navigation";
interface CallPopupProps {
    salesNumber: string
    careersNumber: string
    academyNumber: string
    basic_detailTeams?: any // keeping your existing prop structure
}
export default function CallPopup({ salesNumber, careersNumber,academyNumber }: CallPopupProps) {
const pathname = usePathname();
const isDigitalPage = pathname?.startsWith("/digital-marketing-services");

    const content = (
        <div className="w-64 p-2">
                       {!isDigitalPage && (
            <div className="text-center mb-4">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">Select a Department</h3>
                <p className="text-sm text-gray-600">We&apos;ll connect you to the right team.</p>
            </div>
                       )}
            <div className="space-y-3">
                {/* Sales Option */}
            {!isDigitalPage && (
                <Link href={`tel:${academyNumber}`} className="block">
                    <div className="flex items-center p-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer group hover:bg-[#fde3d8af] hover:border-orange">
                        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:text-orange">
                            <TbSchool className="text-xl" />
                        </div>
                        <div className="ml-3 flex-1">
                            <div className="font-medium text-black">Academy</div>
                            <div className="text-sm text-gray-500">{academyNumber}</div>
                        </div>
                    </div>
                </Link>
)}
                {/* Careers Option */}
                {!isDigitalPage && (
                <Link href={`tel:${careersNumber}`} className="block">
                    <div className="flex items-center p-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer group hover:bg-lightblue hover:border-blue">
                        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:text-blue">
                            <MdBusinessCenter className="text-xl" />
                        </div>
                        <div className="ml-3 flex-1">
                            <div className="font-medium text-black">Careers & HR</div>
                            <div className="text-sm text-gray-500">{careersNumber}</div>
                        </div>
                    </div>
                </Link>
                )}
     
                <Link href={`tel:${salesNumber}`} className="block">
                <div className="text-header">
                    <div className="flex items-center p-3 rounded-lg border border-gray-200 transition-all duration-200 cursor-pointer group hover:bg-lightpink hover:border-pink">
                        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors group-hover:text-pink">
                            <MdTrendingUp className="text-xl" />
                        </div>
                        <div className="ml-3 flex-1">
                            <div className="font-medium text-black">Sales & Support</div>
                            <div className="text-sm text-gray-500">{salesNumber}</div>
                        </div>
                    </div></div>
                </Link>
 

            </div>
        </div>
    )

    return (
        <Popover
            content={content}
            title={null}
            trigger="click"
            placement="bottomRight"
            overlayClassName="call-popup-overlay"
        >
            <button 
              aria-label="Call us"
            className="mr-5 hidden sm:flex bg-pinkdarker items-center justify-center px-2 w-[40px] h-[40px] py-[8px] 2xl:py-3 text-white bg-pink hover:bg-pinkdarker rounded-full transition duration-300">
                <span
                    className="font-semibold text-[24px]"
                    style={{
                        animation: "shake 0.5s ease-in-out infinite",
                        display: "inline-block",
                    }}
                >
                    <MdWifiCalling3 />
                </span>
            </button>
        </Popover>
    )
}
