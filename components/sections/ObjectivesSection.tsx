import React from "react";

export default function ObjectivesSection() {
  const objectives = [
    {
      id: 1,
      text: "Subsidize and fully pay for blood, oxygen, and essential medical supplies to 2000 economically disadvantaged and vulnerable individuals in Nigeria and Kenya.",
      bg: "bg-[#0156CF]",
    },
    {
      id: 2,
      text: "Establish partnership with ten (10) public healthcare facilities and five (5) corporate partners.",
      bg: "bg-[#7F59B0]",
    },
    {
      id: 3,
      text: "Build BOAT Foundation as an independent, trusted brand.",
      bg: "bg-[#01CFAD]",
    },
    {
      id: 4,
      text: "Strengthen stakeholder engagement by increasing awareness of research findings, and facilitating information dissemination on preventive healthcare, blood drives, and other programs (OR).",
      bg: "bg-[#1C4075]",
    },
    {
      id: 5,
      text: "Raise a hundred million naira (1,000,000,000.00) through fundraising and donor engagement with our grants and partnership system.",
      bg: "bg-[#B5C27A]",
    },
  ];

  return (
    <section className="bg-white px-6 md:px-20 py-16">
      <h2 className="text-2xl md:text-3xl font-semibold text-black mb-10">
        Our Objectives and Goals
      </h2>

      <div className="flex flex-col md:grid md:grid-cols-2 gap-6">
        {objectives.map((item) => (
          <div
            key={item.id}
            className={`${item.bg} text-white rounded-lg p-6 flex gap-4 items-start shadow-md`}
          >
            <div className="flex-shrink-0">
              <span className="bg-white text-black font-bold rounded-tl-md rounded-br-md w-8 h-8 flex items-center justify-center">
                {item.id}.
              </span>
            </div>
            <p className="text-[16px] leading-relaxed text-white">
              {item.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
