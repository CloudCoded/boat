import React from 'react'
import { BsTwitterX } from "react-icons/bs";
import { SiInstagram } from "react-icons/si";
import { TbBrandWhatsapp } from "react-icons/tb";
import { SlSocialFacebook } from "react-icons/sl";
import { FaLocationArrow } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { IoIosCall } from "react-icons/io";

export default function Footer() {
  return (
    <section
      className="bg-[#1C4075] text-white px-6 md:px-16 py-12"
      style={{
        backgroundImage: `url("/poly.png")`,
        backgroundRepeat: "repeat",
        backgroundSize: "250px",
      }}
    >
      <div className="flex flex-col md:flex-row justify-between gap-10">
        {/* Left Section */}
        <div className="flex flex-col gap-6 w-full md:w-2/3">
          <h2 className="text-xl font-semibold">BOAT Foundation</h2>

          <div className="flex items-start gap-3">
            <FaLocationArrow className="text-lg mt-1" />
            <p className="text-sm leading-relaxed">
              Main Office: 15, McWen Street, Sabo Yaba, Lagos, Nigeria.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <MdEmail className="text-lg" />
            <p className="text-sm">hello@boatfund.org</p>
          </div>

          <div className="flex items-center gap-3">
            <IoIosCall className="text-lg" />
            <p className="text-sm">+234 909 7167 238</p>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col justify-between w-full md:w-1/3 text-sm">
          <div>
            <p className="mb-4 text-sm">Follow us on our socials for more updates</p>
            <div className="flex items-center gap-5 text-2xl">
              <BsTwitterX size={35} className="cursor-pointer hover:text-gray-300 transition" />
              <SiInstagram size={35} className="cursor-pointer hover:text-gray-300 transition" />
              <TbBrandWhatsapp size={35} className="cursor-pointer hover:text-gray-300 transition" />
              <SlSocialFacebook size={35} className="cursor-pointer hover:text-gray-300 transition" />
            </div>
          </div>

          <div className="flex md:flex-row md:items-end gap-3 md:gap-6 mt-6 md:mt-0 text-sm text-gray-300">
            <a href="#" className="hover:text-white transition">Terms of Service</a>
            <a href="#" className="hover:text-white transition">Privacy Policy</a>
          </div>
        </div>
      </div>
    </section>
  );
}