"use client";

import React from "react";
import LearnMoreSection from "@/components/sections/LearnMoreSection";
import WhereWeWorkSection from "@/components/sections/WhereWeWorkSection";
import OurTechSection from "@/components/sections/OurTechSection";
import FrSection from "@/components/sections/FrSection";
import MsSection from "@/components/sections/MsSection";
import Gallery from "@/components/sections/Gallery";
import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function page() {
  return (
    <>
      <LearnMoreSection />
      <WhereWeWorkSection />
      <OurTechSection />
      <FrSection />
      <Gallery />
      <TeamSection />
      <MsSection />
      <ContactSection />
      <Footer />
    </>
  );
}
