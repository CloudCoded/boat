"use client";
import React, { useState } from "react";
import Image from "next/image";

export default function HealthcareSection() {
  const [hovered, setHovered] = useState<number | null>(null);

  const cards = [
    {
      image: "/nurse.png",
      title: "Free Medical Supplies",
      color: "bg-[#0D6EFD]",
      description:
        "We are building a network of hospitals and healthcare workers across Africa who help us verify claims of patients who cannot afford medical supplies or pay their bills. Join the BOAT Doctor network here.",
    },
    {
      image: "/mother.png",
      title: "Free Healthcare",
      color: "bg-[#D48A00]",
      description:
        "We provide timely access to care which leads to better health and reduced mortality rates. Everyone receives necessary care and we encourage routine check-ups and preventive measures.",
    },
    {
      image: "/nursebox.png",
      title: "Mental Health Services",
      color: "bg-[#1C4075]",
      description:
        "Our mental health services help provide accessible and affordable mental health care for helpless Africans struggling with mental health issues to reduce stigma, improve health outcomes, and increase overall well-being.",
    },
  ];

  return (
    <section className="min-h-screen">
      <div className="flex justify-start gap-2 mt-10 ">
        <div className="w-[75px] h-[8px] bg-[#043E91]" />
        <div className="relative top-[-21] left-0 w-full md:max-w-[770px] md:px-0">
          <h2 className="text-[18px] md:text-[32px]">
            We are writing a new chapter in Africa’s story - Guaranteed{" "}
            <span className="text-[#1C4075]">Healthcare</span> for All
          </h2>

          <div className="flex items-center gap-6">
            <div>
              <h2 className="text-[#1C4075] text-[18px] md:text-[25px] font-bold">3,536+</h2>
              <p className="text-[14px] md:text-[16px]">People impacted</p>
            </div>

            <div className="w-[1px] h-[60px] bg-[#1C4075]" />

            <div>
              <h2 className="text-[#1C4075] text-[18px] md:text-[25px] font-bold">1,100+</h2>
              <p className="text-[14px] md:text-[16px]">Medical Products Distributed</p>
            </div>
          </div>
        </div>
      </div>
      {/* Card container */}
      <div className="flex flex-col gap-8 md:gap-0 md:flex-row w-full md:h-[700px] p-6 md:p-20">
        {cards.map((card, index) => (
          <div
            key={index}
            className="relative md:flex-1 h-[350px] md:h-full overflow-hidden cursor-pointer transition-all duration-700 ease-in-out"
            onMouseEnter={() => setHovered(index)}
            onMouseLeave={() => setHovered(null)}
          >
            {/* Background Image */}
            <Image
              src={card.image}
              alt={card.title}
              fill
              className="object-cover brightness-90 transition-transform duration-700 ease-in-out group-hover:scale-105"
            />

            {/* Overlay Section */}
            <div
              className={`absolute bottom-0 left-0 w-full text-white transition-all duration-700 ease-in-out transform ${
                hovered === index
                  ? "translate-y-0"
                  : "translate-y-[calc(100%-80px)] "
              } ${card.color} p-6 md:p-8 flex flex-col justify-end`}
            >
              {/* Title */}
              <h3 className="text-[16px] md:text-[20px] font-semibold mb-2">
                {card.title} <span>{">>"}</span>
              </h3>

              {/* Expanded content */}
              <div
                className={`transition-all duration-700 ease-in-out delay-200 ${
                  hovered === index
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-5"
                }`}
              >
                <p className="text-sm md:text-[12px] leading-relaxed mb-4">
                  {card.description}
                </p>

                <div className="w-full h-[1px] bg-white/20 mb-4" />

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-[13px] md:text-[14px]">
                  <div className="flex flex-col justify-center items-center">
                    <h1 className="font-bold text-[24px]">14,500</h1>
                    <p className="text-[8px]">People Served</p>
                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <h4 className="font-bold text-[24px]">2,342</h4>
                    <p className="text-[8px]">Blood Delivered</p>
                  </div>
                  <div className="flex flex-col justify-center items-center">
                    <h4 className="font-bold text-[24px]">1,922</h4>
                    <p className="text-[8px]">Oxygen Delivered</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[24px]">12,223</h4>
                    <p className="text-[8px]">Medicine Delivered</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
