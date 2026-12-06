"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Useapi } from "@/helpers/apiContext";
import Image from "next/image";
import NavbarItems from "@/components/CommonComponent/Navbar-items";

// Dynamically import the mobile menu with a fallback
const SheetSide = dynamic(
  () => import("@/components/CommonComponent/Mobilemenu"),
  { ssr: false, loading: () => null }
);
const Navbar = () => {
  const { basic_details } = Useapi();
  return (
    <nav aria-label="Main Navigation" className="text-homeblack py-3 lg:py-0 sticky shadow-md -top-2 z-30 bg-white">
      <div className="w-full px-4 xl:w-[95%] 2xl:w-[80%] mx-auto">
        <div className="flex w-full justify-between items-center">
          <div className="w-fit">
            <Link href="/" aria-label="Go to Home Page" title="Go to Home Page">
              <Image
                src={basic_details?.basic_details[0]?.logo || "/images/logo.png"}
                width={174}
                height={62}
                fetchPriority="high"
                sizes="137px"
                alt={basic_details?.basic_details[0]?.logo_alt || "W3era Logo"}
                className="w-[137px] h-auto cursor-pointer"
              />
            </Link>
          </div>
          <div className="hidden w-full lg:block">
            <NavbarItems show={0} />
          </div>
          <div className="text-[26px] lg:hidden cursor-pointer">
            <SheetSide />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
