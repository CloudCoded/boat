import React from "react";
import { motion } from "framer-motion";

export default function FrSection() {
  return (
    <section className="min-h-screen text-white flex flex-col justify-center">
      <div className="flex flex-col md:flex-row justify-center items-center min-h-screen w-full text-center md:text-left gap-8 px-6 mdp-0">
        {/* left section */}
        <motion.div
          className="flex justify-center items-center"
          initial={{ opacity: 0, x: 120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <img
            src="/fr.png"
            alt="One Donor App"
            className="max-w-[700px] w-full"
          />
        </motion.div>

        {/* right section */}
        <motion.div
          className="flex flex-col gap-6 max-w-[480px]"
          initial={{ opacity: 0, x: -120 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <h3 className="text-[24px] md:text-[32px] font-bold text-black">
            First Response Mobile App
          </h3>
          <p className="text-[16px] md:text-[20px] leading-relaxed text-black">
            We created First Response with the realities of Nigerian emergencies
            in mind — unpredictable traffic, limited public information, and
            care that often arrives too late.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
