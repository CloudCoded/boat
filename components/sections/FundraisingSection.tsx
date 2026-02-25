import React, { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import AppModal from "../ui/AppModal";
import InvolvedModal from "@/app/(Home)/get-involved/InvolvedModal";

export default function FundraisingSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <>
      <section className="min-h-screen bg-[#1C4075] text-white flex flex-col justify-center">
        <div className="flex justify-start items-center gap-2 mt-10 ">
          <div className="w-[75px] h-[8px] bg-[#fff]" />
          <h2 className="text-[24px] md:text-[32px] font-semibold">
            Fundraising Status
          </h2>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-10 w-full p-6 md:p-20">
          {/* Left Side */}
          <motion.div
            className="flex flex-col gap-5"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <div>
              <p className="text-[24px] md:text-[32px] mb-2">
                Total amount raised:{" "}
                <span className="font-semibold">500,000.00</span>
              </p>
              <p className="text-[24px] md:text-[32px] mb-8">
                Target: <span className="font-semibold">100,000,000.00</span>
              </p>
            </div>

            <div>
              <div className="gap-2 max-w-xl">
                {" "}
                <h3 className="text-[24px] md:text-[30px] font-bold mb-4">
                  Your Donation Will Save Lives
                </h3>
                <p className="text-[18px] md:text-[20px] leading-relaxed mb-6">
                  Our work is made possible by donors who believe in our shared
                  mission –{" "}
                  <span className="font-semibold text-white">
                    No African should die because they cannot afford medical
                    supplies.
                  </span>
                </p>
              </div>
              <div>
                <p className="text-[18px] md:text-[20px] mb-6">
                  Help us reach our target faster by donating
                </p>
              </div>
            </div>

            <button
              className="bg-[#0156CF] w-[220px] py-3 hover:bg-blue-700 text-white font-semibold  rounded-lg cursor-pointer"
              onClick={handleOpenModal}
            >
              Donate Now
            </button>
          </motion.div>

          {/* Right Side (Cards) */}
          <motion.div
            className="flex flex-col bg-[#fff] p-8 gap-6 rounded-xl"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {/* Current amount raised */}
            <div className="bg-[#406EB0] w-[380px] md:w-[450px] h-[200px] md:h-[240px] rounded-xl p-6 shadow-lg relative">
              <div className="flex justify-end items-center">
                <p className="text-sm mb-3">Current amount raised</p>
              </div>

              <div className="flex flex-col gap-2">
                <Image
                  src="/moneyfilled.png"
                  alt="fam"
                  width={30}
                  height={100}
                />
                <h3 className="text-3xl font-bold mb-1">₦500,000.00</h3>
                <p className="text-sm">Five hundred thousand naira only</p>
              </div>

              {/* Optional decorative watermark */}
              <div className="absolute right-[-30] bottom-1 text-6xl select-none">
                <Image src="/di.png" alt="fam" width={150} height={100} />
              </div>
            </div>

            {/* Progress bar */}
            <div className="w-full bg-[#E1EDFF] h-3 rounded-full relative">
              <div
                className="bg-[#406EB0] h-3 rounded-full relative"
                style={{ width: `${10}%` }}
              >
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-6 h-6 bg-[#406EB0] rounded-full"></div>
              </div>
            </div>

            {/* Target */}
            <div className="bg-[#027B30] w-[380px] md:w-[450px] h-[200px] md:h-[240px] rounded-xl p-6 shadow-lg relative">
              <div className="flex justify-end items-center">
                <p className="text-sm mb-3 opacity-80">Target</p>
              </div>

              <div className="flex flex-col gap-2">
                <Image src="/target.png" alt="fam" width={30} height={100} />

                <h3 className="text-3xl font-bold mb-1">₦100,000,000.00</h3>
                <p className="text-gray-300 text-sm">
                  One hundred million naira only
                </p>
              </div>

              {/* Optional decorative watermark */}
              <div className="absolute right-[-30] bottom-1 text-6xl select-none">
                <Image src="/di.png" alt="fam" width={150} height={100} />
              </div>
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
