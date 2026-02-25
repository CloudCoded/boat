"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import AppModal from "../ui/AppModal";
import InvolvedModal from "@/app/(Home)/get-involved/InvolvedModal";

export default function WhoSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <>
      <section
        className="min-h-screen text-white flex flex-col justify-center px-6 md:px-12 lg:px-20 py-20 bg-[#F9FAFB]"
        id="who"
      >
        <div className="flex flex-col md:flex-row justify-around items-center w-full gap-16">
          {/* LEFT section — slides in from RIGHT */}
          <motion.div
            className="flex flex-col gap-6 max-w-[600px] text-black text-center md:text-left"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h3 className="text-[22px] md:text-[24px] font-semibold">
              Who we are
            </h3>
            <p className="text-[16px] md:text-[18px] leading-relaxed text-[#000]">
              <span className="font-bold">Blood And Oxygen Access Trust Foundation</span> is a non-profit that funds the purchase of medical
              supplies (blood, oxygen, and medicines) for low-income patients in
              underserved communities across Africa.
            </p>

            <div className="flex justify-center md:justify-start">
              <button
                className="bg-[#0156CF] w-[200px] md:w-[250px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer"
                onClick={handleOpenModal}
              >
                Donate Now
              </button>
            </div>
          </motion.div>

          {/* RIGHT section — slides in from LEFT */}
          <motion.div
            className="relative flex justify-center items-center w-full max-w-[500px]"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Image Wrapper */}
            <div className="relative w-full flex justify-center items-center px-4 md:px-0">
              {/* First Image */}
              <img
                src="/smile1.png"
                alt="Mother and baby"
                className="w-[50%] sm:w-[70%] md:w-[70%] rounded-xl shadow-lg border border-gray-100 right-[80] relative md:bottom-[80px] md:right-[90px]"
              />

              {/* Second Image (overlayed) */}
              <img
                src="/smile2.png"
                alt="Grandmother and child"
                className="w-[50%] sm:w-[50%] md:w-[70%] rounded-xl shadow-lg border border-gray-100 absolute top-[40%] left-[70%] transform -translate-x-1/2 md:translate-x-0 md:left-[160px] md:top-[100px] z-10"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {isModalOpen && (
        <AppModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          size="2xl"
          backdrop="blur"
        >
          <InvolvedModal />
        </AppModal>
      )}
    </>
  );
}
