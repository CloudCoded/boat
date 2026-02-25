import React from "react";
import { motion } from "framer-motion";
import { useGetDownload } from "@/hooks/downloadreport";

export default function QuarterlyReportSection() {
    const {  refetch, isFetching } = useGetDownload();

    const handleDownload = async () => {
      const res = await refetch();

      if (!res) return;

      const fileURL = window.URL.createObjectURL(new Blob([res?.data?.data]));
      // const fileURL = res?.data?.data?.url
      const link = document.createElement("a");
      link.href = fileURL;

      link.download = "reports.zip";
      link.click();
    }
  return (
    <section className="min-h-screen bg-[#64A4FF33] w-full p-5 md:p-20 flex flex-col justify-center">
      {/* left side */}

      <div className="flex flex-col gap-10 md:flex-row justify-between items-center ">
        <motion.div
          className="flex flex-col justify-center gap-5 bg-[#FFFFFF] w-[508px] h-[500px] shadow-lg"
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="bg-[#E6F1FF] w-full p-6">
            <p className="text-center text-[20px] md:text-[24px] text-[#1C4075]">
              Quarterly Financial Report
            </p>
          </div>

          <div className="p-10 md:p-6 w-full md:max-w-[350px]">
            <p className="text-[16px] md:text-[18px] text-gray-500 leading-relaxed">
              This report has been made available to the public as a means of
              showcasing transparency in our system and operations. BOAT
              Foundation will always ensure its dealings are transparent to its
              stakeholders and donors.
            </p>
          </div>
        </motion.div>

        {/* right side */}

        <motion.div
          className="flex flex-col justify-center items-start gap-10 w-full md:max-w-md"
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: false, amount: 0.3 }}
        >
          <div className="p-3 md:p-0">
            {" "}
            <h2 className="text-[20px] md:text-[24px] font-semibold mb-2">
              Quarterly Financial Report
            </h2>
            <p className="text-[16px] md:text-[18px] leading-relaxed">
              This report has been made available to the public as a means of
              showcasing transparency in our system and operations. BOAT
              Foundation will always ensure its dealings are transparent to its
              stakeholders and donors.
            </p>
          </div>
          <button onClick={handleDownload} className="bg-[#0156CF] w-[220px] py-3 hover:bg-blue-700 text-white font-semibold  rounded-lg cursor-pointer">
            {isFetching ? "Downloading..." : "Download Report"}
          </button>
        </motion.div>
      </div>
    </section>
  );
}
