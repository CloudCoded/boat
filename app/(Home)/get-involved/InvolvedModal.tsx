import React from "react";
import { useRouter } from "next/navigation";

export default function InvolvedModal() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center py-6  text-center bg-white rounded-2xl">
      <h2 className="text-xl font-bold mb-2">
        I’d like to partner with BOAT Foundation!
      </h2>

      <p className=" mb-6 text-[15px]">
        How would you like to partner with BOAT Foundation?
      </p>

      <div className="flex flex-col gap-3 w-full max-w-sm">
        <button
          className="bg-[#0156CF] hover:bg-[#0145a6] text-white font-semibold py-3 rounded-lg"
          onClick={() => router.push("/donation")}
        >
          Donate Money
        </button>

        <button
          className="bg-[#6D45A1] hover:bg-[#593783] text-white font-semibold py-3 rounded-lg"
          onClick={() => router.push("/blood")}
        >
          Donate Blood
        </button>

        <button
          className="bg-[#127C6B] hover:bg-[#0e5e52] text-white font-semibold py-3 rounded-lg"
          onClick={() => router.push("/others")}
        >
          Donate Other Essentials
        </button>
      </div>
    </div>
  );
}
