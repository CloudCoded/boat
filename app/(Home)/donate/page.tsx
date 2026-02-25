"use client";

import React from "react";
import ActOfLoveSection from "@/components/sections/ActOfLoveSection";
import FundraisingSection from "@/components/sections/FundraisingSection";
import QuarterlyReportSection from "@/components/sections/QuarterlyReportSection";
// import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function Page() {
  return (
    <>
      <ActOfLoveSection />
      <FundraisingSection />
      <QuarterlyReportSection />
      {/* <TeamSection /> */}
      <ContactSection />
      <Footer />
    </>
  );
}
