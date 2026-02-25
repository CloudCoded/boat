import React from "react";

export default function ImpactSection() {
  return (
    <section
      className="relative bg-cover bg-center h-screen text-white"
      style={{ backgroundImage: `url("/fam.png")` }}
    >
      {/* transparent big texts */}
      <h1 className="absolute top-15 left-10 text-6xl md:text-8xl font-extrabold text-white/10 select-none">
        BOAT
      </h1>
      <h1 className="absolute bottom-25 right-10 text-6xl md:text-8xl font-extrabold text-white/10 select-none">
        FOUNDATION
      </h1>

      {/* CONTENT */}

      <div className="relative z-10 flex flex-col justify-center h-full px-6 md:pl-15 w-full md:max-w-1xl">
        <div className="bg-[#E3ECF9] w-[250px] h-[30px] flex items-center justify-center rounded-[20px]">
          <p className="text-[14px] text-[#0156CF]">Guaranteed Healthcare For All</p>
        </div>

        <div className="max-w-[750px] mb-6">
          <p className="text-[24px] md:text-[45px] font-bold mb-1 leading-snug">
            BOAT Foundation is a Non-Profit providing access to Healthcare for
            Africans who cannot afford it
          </p>
        </div>
        
        <a href="#keyresult">
        <button className="bg-[#0156CF] w-[250px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer">
          Our Impact in Africa
        </button>
        </a>
      </div>
    </section>
  );
}