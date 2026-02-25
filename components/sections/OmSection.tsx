import React from "react";

export default function OmSection() {
  return (
    <section
      className="h-auto text-white flex flex-col justify-center items-center px-6 md:px-20 py-16"
      style={{
        background: "linear-gradient(180deg, #1C4075 0%, #2E6BC5 100%)",
      }}
    >
      <div className="grid grid-cols-1 gap-8 w-full max-w-[1000px]">
        {/* FIRST BOX */}
        <div className="flex justify-between items-center w-full h-[150px] bg-[#1C407580] border border-white rounded-md px-8 backdrop-blur-sm shadow-lg gap-4">
          <div className="flex-shrink-0">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-25 h-20 md:w-40 md:h-20 object-contain"
            />
          </div>

          <div className="max-w-[700px]">
            <h3 className="text-[20px] md:text-2xl font-semibold mb-2">
              Our Mission
            </h3>
            <p className="text-[12px] md:text-sm md:text-base leading-relaxed">
              To build a sustainable public trust that guarantees access to
              medical supplies for the most vulnerable.
            </p>
          </div>
        </div>

        {/* SECOND BOX — moved to the right */}
        <div className="flex justify-between items-center w-full h-[150px] bg-[#1C407580] border border-white rounded-md px-8 backdrop-blur-sm shadow-lg md:ml-20 gap-4">
          <div className="flex-shrink-0">
            <img
              src="/logo.png"
              alt="Logo"
              className="w-25 h-20 md:w-40 md:h-20 object-contain"
            />
          </div>

          <div className="max-w-[700px]">
            <h3 className="text-[20px] md:text-2xl font-semibold mb-2">
              Our Vision
            </h3>
            <p className="text-[12px] md:text-sm md:text-base leading-relaxed">
              To create a future where no one dies due to lack of affordable
              medical resources and supplies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
