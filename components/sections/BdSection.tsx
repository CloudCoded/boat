"use client";
import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function BdSection() {
  const router = useRouter();

  return (
    <section className="h-auto bg-[#64A4FF33] text-white flex flex-col justify-center px-6 md:px-20 py-10 overflow-hidden" id="bd">
      <div>
        <p className="text-[24px] md:text-[32px] text-black font-bold mb-8">What We Do</p>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center w-full md:text-left gap-10">
        {/* LEFT section — slides in from RIGHT */}
        <motion.div
          className="flex flex-col gap-6 max-w-[750px] text-black"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="flex flex-col gap-6">
            <h3 className="text-[20px] md:text-[24px] font-semibold">Blood Drives</h3>
            <p className="text-[16px] md:text-[18px] leading-relaxed">
              At <span className="font-bold">Blood And Oxygen Access Trust Foundation</span>, we believe that consistent access to safe
              blood saves lives especially among economically disadvantaged and
              vulnerable individuals. As part of our mission, we organize and
              support blood drives in partnership with organizations that share
              our commitment to improving healthcare access and outcomes. We
              collaborate with institutions, community groups, and corporate
              entities that are passionate about making a measurable difference.
              Together, we work to raise awareness about the importance of
              voluntary blood donation, increase donor turnout, and ensure that
              lifesaving blood is readily available when and where it’s needed
              most.
            </p>
          </div>

          <button className="bg-[#0156CF] w-[250px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer" onClick={() => router.push("/volunteer")}>
            Become a Volunteer
          </button>
        </motion.div>

        {/* RIGHT section — slides in from LEFT */}
        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/balot.png"
            alt="One Donor App"
            className="max-w-[600px] w-full rounded-xl"
          />
        </motion.div>
      </div>
    </section>
  );
}
