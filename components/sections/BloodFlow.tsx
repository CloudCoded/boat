"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { RiLock2Fill } from "react-icons/ri";
import DonationModal from "@/app/donation/DonationModal";

export default function BloodFlow() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false)
  }

  return (
    <>
      <section className="min-h-screen flex justify-center items-center bg-gray-50 p-4">
        <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-2xl overflow-hidden w-full max-w-5xl">
          {/* LEFT SECTION */}
          <div className="w-full md:w-1/2 bg-white flex flex-col justify-between">
            <img
              src="/balot.png"
              alt="Donation impact"
              className="w-full h-[250px] md:h-[280px] object-cover"
            />
            <div className="p-6">
              <h3 className="text-[#0156CF] font-bold mb-1">BOAT Foundation</h3>
              <h2 className="text-[20px] font-bold mb-3 leading-snug">
                Your Donation Will Save Lives
              </h2>
              <p className="text-gray-700 mb-6 text-[15px] leading-relaxed">
                Our work is made possible by donors who believe in our shared
                mission —{" "}
                <strong>
                  No African should die because they cannot afford medical
                  supplies.
                </strong>
              </p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full md:w-1/2 bg-white p-8 flex flex-col justify-between"
          >
           
              <>
                {/* Step 3: Dedication Info */}
                <div>
                  <div className="flex items-center justify-around mb-6">
                    <img
                      src="/dl.png"
                      alt="Boat logo"
                      className="h-20 w-auto object-contain"
                    />
                    <div className="flex items-center gap-2">
                      <RiLock2Fill size={20} />
                      <h3 className="font-bold text-lg">Secured Donation</h3>
                    </div>
                  </div>

                  <p className="text-[20px] font-semibold mb-6">
                    Eligibility criteria for Blood Donation
                  </p>

                  <div className="flex gap-2">
                    <div className="w-8 h-8 bg-[#0156CF] flex justify-center items-center text-white text-sm rounded-tl-lg rounded-br-lg">
                        <p>1.</p>
                    </div>
                    <div>
                        <p className="text-[20px] font-bold">Must be Healthy</p>
                        <p className="text-[16px]  text-gray-700">All blood donors must be healthy and be on a healthy diet.</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center gap-3 pt-6">
                  <button onClick={handleOpenModal} className="bg-[#0156CF] text-[12px] md:text-[16px] text-white font-semibold py-3 px-4 rounded-lg w-full">
                    Download the One Donor app now to donate
                  </button>
                </div>
              </>
            
          </motion.div>
        </div>
      </section>

      <DonationModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </>
  );
}
