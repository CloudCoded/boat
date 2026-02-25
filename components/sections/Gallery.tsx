import React from "react";
import { motion } from "framer-motion";

export default function Gallery() {
  return (
    <section className="min-h-screen flex flex-col justify-center">
      <div className="flex justify-start items-center gap-2 mt-10">
        <div className="w-[75px] h-[8px] bg-[#043E91]" />
        <h2 className="text-[24px] md:text-[32px] text-black font-semibold">Gallery</h2>
      </div>

      <div className="px-6 md:px-20 py-10">
        <div className="flex flex-col gap-6 md:gap-0 md:flex-row justify-between items-center mb-6">
          <p className="text-[16px] md:text-[20px]">
            Pictures and writeups from our blood drive events
          </p>
          <button className="ml-auto border border-[#043E91] text-[#043E91] px-5 py-2 rounded-md hover:bg-[#043E91] hover:text-white transition cursor-pointer">
            View all
          </button>
        </div>

        <motion.div className="grid grid-cols-3 gap-6" initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}>
          {/* First Row */}
          <div className="col-span-2 flex gap-6">
            <div className="">
              <img
                src="/mothers.png"
                alt="Mothers"
                className="rounded-lg object-cover w-[1000px]"
              />
            </div>
          </div>
          <div className="">
            <img
              src="/smile.png"
              alt="Smile"
              className="rounded-lg object-cover w-full h-full"
            />
          </div>

          {/* Second Row */}
          <div>
            <img
              src="/smooch.png"
              alt="Smooch"
              className="rounded-lg object-cover w-full h-full"
            />
          </div>
          <div>
            <img
              src="/farm.png"
              alt="Farm"
              className="rounded-lg object-cover w-full"
            />
          </div>
          {/* <div className="col-span-2 flex gap-6"> */}
          <div>
            <img
              src="/boy.png"
              alt="Boy"
              className="rounded-lg object-cover w-full"
            />
          </div>
          {/* </div> */}
        </motion.div>
      </div>
    </section>
  );
}
