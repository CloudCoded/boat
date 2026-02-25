import React from "react";
import { motion } from "framer-motion";

export default function OurTechSection() {
  return (
    <section className="min-h-screen bg-[#1C4075] text-white flex flex-col justify-center">
      <div className="flex justify-start items-center gap-2 mt-10 ">
        <div className="w-[75px] h-[8px] bg-[#fff]" />
        <h2 className="text-[24px] md:text-[32px]">Our Technologies</h2>
      </div>

      <div className="flex flex-col md:flex-row justify-center items-center min-h-screen w-full text-center md:text-left gap-8 px-6 md:p-0">
        {/* Left section */}
        <motion.div
          className="flex flex-col gap-6 max-w-[450px]"
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h3 className="text-[24px] md:text-[32px] font-bold">One Donor Mobile App</h3>
          <p className="text-[16px] md:text-[20px] leading-relaxed">
            The One Donor app is our foremost technology used in organizing and
            tracking blood donations. We implore people with intentions of
            donating to download the app.
          </p>
        </motion.div>

        {/* Right section */}
        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/fone1.png"
            alt="One Donor App"
            className="max-w-[600px] w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
