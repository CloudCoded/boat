import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

export default function OtSection() {
  const router = useRouter();

  return (
    <section className="h-auto bg-[#64A4FF33] text-white flex flex-col justify-center">
      <div className="flex flex-col gap-8 md:flex-row justify-between items-center w-full md:text-left px-6 md:px-20 py-10">
        {/* right section */}
        <motion.div
          className="flex flex-col gap-6 max-w-[750px] text-black"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="flex flex-col gap-6">
            <h3 className="text-[20px] md:text-[24px] font-semibold">Outreaches</h3>
            <p className="text-[16px] md:text-[18px] leading-relaxed">
              At <span className="font-bold">Blood And Oxygen Access Trust Foundation</span>, our community outreaches are a vital part of
              our commitment to improving access to healthcare for vulnerable
              and underserved populations. These outreaches are designed to
              bring essential medical support, health education, and wellness
              services directly to the communities that need them most. We
              collaborate with organizations and partners that share our vision
              of equitable healthcare access. Through these joint efforts, we
              deliver targeted interventions that address critical health
              challenges, promote preventive care, and empower individuals with
              the knowledge and resources to take charge of their well-being.
            </p>
          </div>

          <button
            className="bg-[#0156CF] w-[250px] hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg cursor-pointer"
            onClick={() => router.push("/volunteer")}
          >
            Become a Volunteer
          </button>
        </motion.div>

        {/* left section */}
        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/tc.png"
            alt="One Donor App"
            className="max-w-[600px] w-full"
          />
        </motion.div>
      </div>
    </section>
  );
}
