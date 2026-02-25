"use client";
import React from "react";
import { RiArrowRightDoubleFill } from "react-icons/ri";

export default function HomeSection() {
  return (
    <section
      className="relative bg-cover bg-center h-screen text-white flex flex-col justify-between"
      style={{
        backgroundImage: `url("/newbg.png")`,
        backgroundColor: "#031A3D",
      }}
    >
      {/* Content Section */}
      <div className="flex flex-col md:flex-row justify-between items-center h-full w-full px-6 md:px-20 pt-10 md:pt-0 pb-16 md:pb-0">
        {/* Left Side */}
        <div className="text-left max-w-[720px] mb-10 md:mb-0">
          <h1 className="text-6xl sm:text-7xl md:text-8xl lg:text-[90px] opacity-20 md:opacity-100 font-extrabold text-white mb-4 select-none">
            BOAT
          </h1>
          <p className="text-[18px] sm:text-[20px] md:text-[25px] mb-6 leading-snug">
            <span className="font-bold">Blood And Oxygen Access Trust Foundation</span> is a Non-Profit providing access to Healthcare for
            Africans who cannot afford it.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#bd">
            <button className="flex justify-center items-center gap-2 bg-[#0156CF] w-full sm:w-[200px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer" >
              Learn More <RiArrowRightDoubleFill />
            </button>
            </a>
            <button
              className="bg-[#0156CF] w-full sm:w-[280px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer"
              onClick={() => {
                const userAgent =
                  navigator.userAgent || navigator.vendor ;

                if (/iPhone|iPad|iPod/i.test(userAgent)) {
                  // iOS device
                  window.open(
                    "https://apps.apple.com/us/app/first-response-by-lifebank/id6744411159",
                    "_blank"
                  );
                } else {
                  // Default to Android
                  window.open(
                    "https://play.google.com/store/apps/details?id=com.lifebank.firstresponse",
                    "_blank"
                  );
                }
              }}
            >
              Visit First Response by BOAT
            </button>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex flex-col gap-6 md:gap-15 text-white items-center md:items-end mb-15 md:mb-0">
          <p className="text-[14px] sm:text-[16px] border border-white rounded-full px-4 py-2 text-center">
            (01) Donation of medical supplies
          </p>
          <p className="text-[14px] sm:text-[16px] border border-white rounded-full px-4 py-2 relative md:left-8">
            (02) Distribution of donated supplies
          </p>
          <p className="text-[14px] sm:text-[16px] border border-white rounded-full px-4 py-2 text-center">
            (03) Lives of women and children saved
          </p>
        </div>
      </div>

      {/* Bottom Transparent Big Text */}
      <div className="absolute bottom-10 right-6 md:bottom-16 md:right-16 text-right">
        <div className="bg-[#F0DD90] w-[220px] md:w-[250px] h-[28px] md:h-[30px] hidden md:flex justify-center items-center rounded-[20px]">
          <p className="text-[12px] md:text-[14px] text-[#000] text-center font-medium">
            Guaranteed Healthcare For All
          </p>
        </div>

        <h1 className="text-[60px] sm:text-[90px] md:text-[120px] lg:text-[90px] font-extrabold text-white opacity-20 md:opacity-100 select-none leading-none">
          FOUNDATION
        </h1>
      </div>
    </section>
  );
}
