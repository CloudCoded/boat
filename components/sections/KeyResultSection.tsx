import React from "react";
import Image from "next/image";

export default function KeyResultSection() {
  const data = [
    {
      title: "Blood",
      color: "text-[#b70303]",
      borderColor: "border-[#b70303]",
      icon: "/blood.png",
      values: [
        { amount: "200,000", label: "Pints donated" },
        { amount: "200,000", label: "Pints distributed" },
      ],
    },
    {
      title: "Oxygen",
      color: "text-[#0156CF]",
      borderColor: "border-[#0156CF]",
      icon: "/oxygen.png",
      values: [
        { amount: "20,000", label: "Cubic meter donated" },
        { amount: "200,000", label: "Cubic meter distributed" },
      ],
    },
    {
      title: "Medicines",
      color: "text-[#027B30]",
      borderColor: "border-[#027B30]",
      icon: "/med.png",
      values: [
        { amount: "200,000", label: "Medication donated" },
        { amount: "200,000", label: "Medication distributed" },
      ],
    },
    {
      title: "Other Essentials",
      color: "text-[#6D45A1]",
      borderColor: "border-[#6D45A1]",
      icon: "/others.png",
      values: [
        { amount: "200,000", label: "Donated" },
        { amount: "200,000", label: "Distributed" },
      ],
    },
  ];

  return (
    <section className="min-h-screen px-6 py-16 md:px-20  bg-white" id="keyresult">
      <div className="w-full mx-auto">
        <h2 className="text-[20px] md:text-2xl mb-10">
          Key Data Result
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-10">
          {data.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden bg-[#F9FAFB] rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100"
            >
              {/* Background watermark */}
              <Image
                src="/img.png"
                alt="plus watermark"
                width={160}
                height={160}
                className="absolute right-[-10px] bottom-[-10px] opacity-80 object-contain pointer-events-none"
              />

              {/* Content */}
              <div className="relative z-10 flex flex-col justify-between">
                {/* Header */}
                <div className="flex items-center gap-2 mb-6">
                  <Image
                    src={item.icon}
                    alt={item.title}
                    width={24}
                    height={24}
                    className="w-6 h-6 object-contain"
                  />
                  <h3
                    className={`font-semibold ${item.color} text-sm md:text-[24px]`}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Values */}
                <div className="flex items-end w-full">
                  {item.values.map((val, i) => (
                    <React.Fragment key={i}>
                      <div>
                        <p
                          className={`text-xl md:text-[32px] font-semibold ${item.color}`}
                        >
                          {val.amount}
                        </p>
                        <p className="text-sm">{val.label}</p>
                      </div>
                      {/* Add vertical divider between values */}
                      {i === 0 && (
                        <div
                          className={`h-16 border-l ${item.borderColor} mx-6`}
                        ></div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
