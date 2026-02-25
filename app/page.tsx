"use client";
import React from "react";
import Numbers from "@/components/sections/Numbers";
import SdSection from "@/components/sections/SdSection";
import OtSection from "@/components/sections/OtSection";
import BdSection from "@/components/sections/BdSection";
import WhoSection from "@/components/sections/WhoSection";
import OaSection from "@/components/sections/OaSection";
import OmSection from "@/components/sections/OmSection";
import ObjectivesSection from "@/components/sections/ObjectivesSection";
import StrategySection from "@/components/sections/StrategySection";
import HomeSetion from "@/components/sections/HomeSetion";
// import TeamSection from "@/components/sections/TeamSection";
import ContactSection from "@/components/sections/ContactSection";
import Footer from "@/components/sections/Footer";

export default function page() {
  return (
    <>
      <HomeSetion />
      <WhoSection />
      <Numbers />
      <OaSection />
      <ObjectivesSection />
      <StrategySection />
      <OmSection />
      <BdSection />
      <SdSection />
      <OtSection />
      {/* <TeamSection /> */}
      <ContactSection />
      <Footer />
    </>
  );
}
