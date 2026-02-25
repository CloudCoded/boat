import React, { useState } from "react";
import { motion } from "framer-motion";
import AppModal from "../ui/AppModal";
import InvolvedModal from "@/app/(Home)/get-involved/InvolvedModal";


export default function MsSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <>
      <section className="min-h-screen bg-[#64A4FF33] text-white flex flex-col justify-center">
        <div className="flex justify-start items-center gap-2 mt-10 ">
          <div className="w-[75px] h-[8px] bg-[#043E91]" />
          <h2 className="text-[24px] md:text-[32px] text-black font-semibold">
            Mission and Vision
          </h2>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center w-full md:text-left px-6 md:px-20 py-10 lg:gap-10">
          {/* lEFTt section */}
          <motion.div
            className="flex justify-center items-center"
            initial={{ opacity: 0, x: 120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <img
              src="/mom.png"
              alt="One Donor App"
              className="max-w-[600px] w-full"
            />
          </motion.div>

          {/* RIGHt section */}
          <motion.div
            className="flex flex-col gap-6 max-w-[750px] text-black"
            initial={{ opacity: 0, x: -120 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <div className="flex flex-col">
              <h3 className="text-[20px] md:text-[32px] font-bold">
                Our Mission Statement{" "}
              </h3>
              <p className="text-[16px] md:text-[20px] leading-relaxed">
                To build a sustainable public trust that guarantees access to
                medical supplies for the most vulnerable.
              </p>
            </div>

            <div className="flex flex-col">
              <h3 className="text-[20px] md:text-[32px] font-bold">
                Our Vision{" "}
              </h3>
              <p className="text-[16px] md:text-[20px] leading-relaxed">
                Our vision is a world where everyone has access to affordable
                and equitable healthcare regardless of their economic state.
              </p>
            </div>

            <button
              className="bg-[#0156CF] w-[350px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer"
              onClick={handleOpenModal}
            >
              Support cause by donating
            </button>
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
