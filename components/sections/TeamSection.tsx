"use client";

import React from "react";
import Image from "next/image";

export default function TeamSection() {
  const teamMembers = [
    {
      name: "Aniekan Joseph",
      role: "Founder",
      image: "/founder.png",
    },
    {
      name: "Aniekan Joseph",
      role: "Executive Director",
      image: "/ed.png",
    },
    {
      name: "Aniekan Joseph",
      role: "Director of Operations",
      image: "/do.png",
    },
    {
      name: "Aniekan Joseph",
      role: "Board Member",
      image: "/techbro.png",
    },
  ];

  return (
    <section
      className="min-h-screen w-full flex flex-col justify-center items-center text-white bg-[#1C4075] bg-repeat p-10 md:p-0"
      style={{
        backgroundImage: `url("/poly.png")`,
        backgroundSize: "250px",
      }}
    >
      {/* Heading */}
      <div className="text-center mb-22">
        <h2 className="text-2xl md:text-4xl font-bold">Meet Our Team</h2>
      </div>

      {/* Team grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10 md:gap-30 px-10 md:px-20">
        {teamMembers.map((member, index) => (
          <div
            key={index}
            className="flex flex-col justify-center items-start text-center bg-transparent"
          >
            <div className="w-[230px] h-[230px] rounded-lg overflow-hidden ">
              <Image
                src={member.image}
                alt={member.name}
                width={230}
                height={230}
                className="object-cover rounded-lg"
              />
            </div>
            <h3 className="text-lg font-semibold">{member.name}</h3>
            <p className="text-sm opacity-80">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
