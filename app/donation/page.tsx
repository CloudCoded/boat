"use client";
import dynamic from "next/dynamic";

const DonationFlow = dynamic(
  () => import("../../components/sections/DonationFlow"),
  { ssr: false }
);

export default DonationFlow;
