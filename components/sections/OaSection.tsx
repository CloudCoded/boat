"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import AppModal from "../ui/AppModal";
import InvolvedModal from "@/app/(Home)/get-involved/InvolvedModal";

export default function OaSection() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  const data = [
    {
      color: "text-[#b70303]",
      borderColor: "border-[#b70303]",
      bgColor: "bg-[#b70303]",
      icon: "/wb.png",
      values: [
        { amount: "200,000+", label: "Pints of blood donated" },
        { amount: "200,000+", label: "Pints of blood distributed" },
      ],
    },
    {
      color: "text-[#0156CF]",
      borderColor: "border-[#0156CF]",
      bgColor: "bg-[#0156CF]",
      icon: "/wt.png",
      values: [
        { amount: "200,000+", label: "Cubic meter donated" },
        { amount: "200,000+", label: "Cubic meter distributed" },
      ],
    },
    {
      color: "text-[#027B30]",
      borderColor: "border-[#027B30]",
      bgColor: "bg-[#027B30]",
      icon: "/wp.png",
      values: [
        { amount: "200,000+", label: "Medication donated" },
        { amount: "200,000+", label: "Medication distributed" },
      ],
    },
    {
      color: "text-[#6D45A1]",
      borderColor: "border-[#6D45A1]",
      bgColor: "bg-[#6D45A1]",
      icon: "/wo.png",
      values: [
        { amount: "200,000+", label: "Other Essentials donated" },
        { amount: "200,000+", label: "Other Essentials distributed" },
      ],
    },
  ];

  return (
    <>
      <section className="min-h-screen bg-[#F7FAFD] flex flex-col justify-center px-6 md:px-20 py-10 overflow-hidden">
        <div className="flex flex-col md:flex-row justify-between items-start w-full gap-12">

          {/* LEFT SECTION */}
          <motion.div
            className="w-full md:w-1/2 max-w-full grid grid-cols-1 md:grid-cols-2 gap-10 place-items-center"
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            {data.map((item, index) => (
              <div
                key={index}
                className={`flex flex-col w-full md:w-[260px] lg:w-[260px] h-[180px] gap-6 shadow-lg p-6 bg-white rounded-lg transition-all ${
                  index % 2 === 1 ? "md:mt-10" : "md:mt-0"
                }`}
              >
                {/* Icon */}
                <div
                  className={`w-10 h-10 flex justify-center items-center rounded-md ${item.bgColor}`}
                >
                  <img
                    src={item.icon}
                    alt="icon"
                    className="w-6 h-6 object-contain text-white"
                  />
                </div>

                {/* Values */}
                <div className="flex justify-center items-center gap-4">
                  <div className="text-center">
                    <h3 className={`font-bold text-lg ${item.color}`}>
                      {item.values[0].amount}
                    </h3>
                    <p className="text-gray-700 text-sm">
                      {item.values[0].label}
                    </p>
                  </div>

                  <div className={`w-[1px] h-10 ${item.bgColor}`} />

                  <div className="text-center">
                    <h3 className={`font-bold text-lg ${item.color}`}>
                      {item.values[1].amount}
                    </h3>
                    <p className="text-gray-700 text-sm">
                      {item.values[1].label}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>

          {/* RIGHT SECTION */}
          <motion.div
            className="w-full md:w-1/2 min-h-full flex flex-col gap-6 max-w-[600px] text-black text-center md:text-left"
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: false, amount: 0.3 }}
          >
            <h3 className="text-[20px] md:text-[24px] font-semibold">Our Approach</h3>
            <p className="text-[16px] md:text-[18px] leading-relaxed">
              Our work is made possible by donors who believe in our shared
              mission —{" "}
              <span className="font-semibold">
                No African should die because they cannot afford medical
                supplies.
              </span>{" "}
              We welcome donors who have a heart for the communities they
              operate in. Ready to save lives?
            </p>

            <div className="flex justify-center md:justify-start">
              <button
                className="bg-[#0156CF] w-[250px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer"
                onClick={handleOpenModal}
              >
                Donate Now
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* MODAL */}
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
