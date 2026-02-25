import React from "react";
import { motion } from "framer-motion";

export default function Numbers() {
  return (
    <section className="w-full bg-[#1C4075] text-white py-16 px-6 md:px-20">
      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
      >
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center">
          <div>
            <h3 className="text-4xl md:text-5xl font-bold mb-2">3000+</h3>
            <p className="text-sm md:text-base">Women and Children helped</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold mb-2">5</h3>
            <p className="text-sm md:text-base">Countries reached</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold mb-2">3000+</h3>
            <p className="text-sm md:text-base">Medical supplies distributed</p>
          </div>
          <div>
            <h3 className="text-4xl md:text-5xl font-bold mb-2">5</h3>
            <p className="text-sm md:text-base">Countries reached</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
