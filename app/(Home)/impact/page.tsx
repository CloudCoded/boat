"use client";

import React from "react";
import ImpactSection from "@/components/sections/ImpactSection";
import HealthcareSection from "@/components/sections/HealthcareSection";
import KeyResultSection from "@/components/sections/KeyResultSection";
// import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";
import StoriesSection from "@/components/sections/StoriesSection";

export default function page() {
  return (
    <>
      <ImpactSection />
      <HealthcareSection />
      <KeyResultSection />
      {/* <StoriesSection />
      <TeamSection /> */}
      <ContactSection />
      <Footer />
    </>
  );
}
