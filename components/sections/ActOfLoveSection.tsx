import React, { useState } from "react";
import AppModal from "../ui/AppModal";
import InvolvedModal from "@/app/(Home)/get-involved/InvolvedModal";

export default function ActOfLoveSection() {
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
        className="relative bg-cover bg-center h-screen text-white"
        style={{
          backgroundImage: `url("/fam.png")`,
        }}
      >
        {/* Dark overlay */}
        {/* <div className="absolute inset-0 bg-black bg-opacity-60"></div> */}

        {/* Transparent big texts */}
        <h1 className="absolute top-15 left-10 text-6xl md:text-8xl font-extrabold text-white/10 select-none">
          BOAT
        </h1>
        <h1 className="absolute bottom-25 right-10 text-6xl md:text-8xl font-extrabold text-white/10 select-none">
          FOUNDATION
        </h1>

        {/* Main content */}
        <div className="relative z-10 flex flex-col justify-center h-full p-6 md:pl-15 max-w-1xl">
          <h2 className="text-[28px] md:text-[45px] font-bold mb-1 leading-snug">
            Giving is an Act of <span className="text-[#0156CF]">Love</span>
          </h2>

          <div className="max-w-xl">
            <p className="text-[18px] md:text-[20px] text-[#fff] mb-6 leading-relaxed">
              Thank you for wanting to be a part of this great cause. We
              appreciate any amount you’re willing to help us with in helping
              African women.
            </p>
          </div>

          <button
            className="bg-[#0156CF] w-[250px]  hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer"
            onClick={handleOpenModal}
          >
            Donate Now
          </button>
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
