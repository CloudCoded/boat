import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function SdSection() {
  const router = useRouter();

  return (
    <section className="h-auto bg-[#64A4FF33] text-white flex flex-col justify-center">
      <div className="flex flex-col-reverse gap-8 md:flex-row justify-between items-center w-full md:text-left px-6 md:px-20 py-10">
        {/* lEFTt section */}
        <motion.div
          className="flex flex-col gap-6 max-w-[750px] text-black"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/sd.png"
            alt="One Donor App"
            className="max-w-[600px] w-full"
          />
        </motion.div>

        {/* RIGHt section */}
        <motion.div
          className="flex flex-col gap-6 max-w-[750px] text-black"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="flex flex-col gap-6">
            <h3 className="text-[20px] md:text-[24px] font-semibold">
              Service Delivery{" "}
            </h3>
            <p className="text-[16px] md:text-[18px] leading-relaxed">
              At <span className="font-bold">Blood And Oxygen Access Trust Foundation</span>, we are committed to ensuring that no life is
              lost due to a lack of essential medical supplies. Our
              patient-centered support system is designed to respond swiftly and
              effectively to urgent medical needs. To initiate support, a
              licensed healthcare professional, typically a doctor or nurse must
              contact us directly on behalf of the patient. The request should
              include a detailed account of the patient’s condition, the
              specific medical supplies required (such as blood, oxygen, or
              essential medications), and supporting documentation to verify the
              medical necessity. Once the request is reviewed and validated, our
              team works promptly to provide the required supplies, helping to
              bridge the gap between critical need and timely care.
            </p>
          </div>

          <button
            className="bg-[#0156CF] w-[250px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer"
            onClick={() => router.push("/volunteer")}
          >
            Become a Volunteer
          </button>
        </motion.div>
      </div>
    </section>
  );
}
