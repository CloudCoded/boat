import React from "react";
import { useRouter } from "next/navigation";

export default function LearnMoreSection() {
    const router = useRouter();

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

      <div className="relative z-10 flex flex-col justify-center items-center h-full px-6 md:pl-15 w-full md:max-w-1xl">
        <div className="bg-[#E3ECF9] w-[250px] h-[30px] flex items-center justify-center rounded-[20px]">
          <p className="text-[14px] text-[#0156CF]">
            Guaranteed Healthcare For All
          </p>
        </div>

        <div className=" mb-6">
          <p className="text-[20px] md:text-[45px] text-center font-bold mb-1 leading-snug">
            Learn more about Blood donation
          </p>

          <p className="text-center text-[14px] md:text-[18px] font-semibold">
            How you make a difference:
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <button onClick={() => router.push("/questionnaire")} className="bg-[#0156CF] w-[350px] md:w-[550px] hover:bg-blue-700 text-white font-semibold py-5 px-6 rounded-lg cursor-pointer">
            Eligibility criteria for blood donation
          </button>

          <button onClick={() => router.push("/questionnaire")} className="bg-[#6D45A1] w-[350px] md:w-[550px] hover:bg-blue-700 text-white font-semibold py-5 px-6 rounded-lg cursor-pointer">
            Fill Health History Questionnaire
          </button>
        </div>
      </div>
    </section>
  );
}
