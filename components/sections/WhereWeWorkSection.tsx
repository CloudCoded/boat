import React from "react";
import { PiMapPinSimpleAreaFill } from "react-icons/pi";

export default function WhereWeWorkSection() {
  return (
    <section className="min-h-screen flex flex-col justify-center bg-white">
      <div className="flex justify-start items-center gap-2  mt-10 ">
        <div className="w-[75px] h-[8px] bg-[#043E91]" />
        <h2 className="text-[24px] md:text-[32px] font-semibold">Where we Work</h2>
      </div>

      {/* Map and country tags */}
      <div className="relative w-full px-6 md:px-20 py-10">
        <img
          src="/map.png"
          alt="Map of Africa"
          className="w-full h-auto rounded-lg"
        />

        {/* Nigeria tag */}
        <div className="absolute top-[45%] left-[32%] transform -translate-x-1/2 -translate-y-1/2 bg-white shadow-md rounded-lg px-3 py-1 flex items-center gap-2">
          <PiMapPinSimpleAreaFill className="w-4 h-4 text-red-500" />
          <span className="text-sm font-semibold">Nigeria</span>
        </div>

        {/* Kenya tag */}
        <div className="absolute bottom-[32%] right-[30%] transform -translate-x-1/2 -translate-y-1/2 bg-white shadow-md rounded-lg px-3 py-1 flex items-center gap-2">
          <PiMapPinSimpleAreaFill className="w-4 h-4 text-red-500" />
          <span className="text-sm font-semibold">Kenya</span>
        </div>

        {/* Ethiopia tag */}
        <div className="absolute bottom-[47%] right-[23%] transform -translate-x-1/2 -translate-y-1/2 bg-white shadow-md rounded-lg px-3 py-1 flex items-center gap-2">
          <PiMapPinSimpleAreaFill className="w-4 h-4 text-red-500" />
          <span className="text-sm font-semibold">Ethiopia</span>
        </div>
      </div>

      {/* Countries and cities */}
      <div className=" grid grid-cols-1 sm:grid-cols-3 gap-8 text-center w-full py-10 px-20">
        {/* Nigeria */}
        <div className="flex flex-col items-start">
          <h3 className="text-lg font-semibold flex items-center justify-center gap-2">
            Nigeria
            {/* <span className="text-[18px]">🇳🇬</span> */}
          </h3>
          <div className="flex gap-10">
            <ul className="mt-3 space-y-1 text-gray-700">
              <li>• Lagos</li>
              <li>• Abuja</li>
              <li>• Kano</li>
              <li>• Kaduna</li>
              <li>• Port Harcourt</li>
            </ul>

            <ul className="mt-3 space-y-1 text-gray-700">
              <li>• Lagos</li>
              <li>• Abuja</li>
              <li>• Kano</li>
              <li>• Kaduna</li>
              <li>• Port Harcourt</li>
            </ul>

            <ul className="mt-3 space-y-1 text-gray-700">
              <li>• Lagos</li>
              <li>• Abuja</li>
              <li>• Kano</li>
              <li>• Kaduna</li>
              <li>• Port Harcourt</li>
            </ul>
          </div>
        </div>

        {/* Kenya */}
        <div className="flex justify-between items-center"> 
        <div>
          <h3 className="text-lg font-semibold">Kenya</h3>
          <ul className="mt-3 space-y-1 text-gray-700">
            <li>• Lagos</li>
            <li>• Abuja</li>
            <li>• Kano</li>
            <li>• Kaduna</li>
            <li>• Port Harcourt</li>
          </ul>
        </div>

        {/* Ethiopia */}
        <div>
          <h3 className="text-lg font-semibold">Ethiopia</h3>
          <ul className="mt-3 space-y-1 text-gray-700">
            <li>• Lagos</li>
            <li>• Abuja</li>
            <li>• Kano</li>
            <li>• Kaduna</li>
            <li>• Port Harcourt</li>
          </ul>
        </div>
        </div>
      </div>
    </section>
  );
}
