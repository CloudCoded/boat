"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { FaHandsHelping, FaCalendarCheck, FaGoogleDrive } from "react-icons/fa";
import { MdKeyboardArrowLeft } from "react-icons/md";
import VolunteerModal from "@/app/volunteer/VolunteerModal";

export default function VolunteerPage() {
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<string>("");

  const roles = [
    {
      id: 1,
      title: "Social media and online work",
      icon: (
        <FaGoogleDrive size={25} color="#1C4075" className=" mx-auto mb-4" />
      ),
      buttonColor: "#0156CF",
      textColor: "#1C4075",
    },
    {
      id: 2,
      title: "Community Organization for blood drives",
      icon: (
        <FaHandsHelping size={25} color="#6D45A1" className="mx-auto mb-4" />
      ),
      buttonColor: "#361F54",
      textColor: "#6D45A1",
    },
    {
      id: 3,
      title: "Fundraising events",
      icon: (
        <FaCalendarCheck size={25} color="#1C4075" className=" mx-auto mb-4" />
      ),
      buttonColor: "#0156CF",
      textColor: "#1C4075",
    },
  ];

  const openModal = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setIsModalOpen(true);
  };

  return (
    <>
      <section className="min-h-screen bg-gray-50 p-6 md:p-10">
        {/* Go back button */}
        <button
          onClick={() => router.back()}
          className="text-sm text-gray-600 flex items-center gap-1 mb-6 hover:text-blue-600 cursor-pointer"
        >
          <MdKeyboardArrowLeft size={30} /> Go back
        </button>

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-xl md:text-3xl font-semibold text-gray-900">
            Become a Volunteer
          </h1>
          <p className="text-[14px] mt-2">
            At BOAT Foundation, we welcome all volunteers like family. <br />
            What would you like to volunteer as?
          </p>
        </div>

        {/* Volunteer roles */}
        <div className="flex flex-wrap justify-center gap-6 max-w-5xl mx-auto">
          {roles.map((role) => (
            <div
              key={role.id}
              className="flex flex-col justify-between items-center bg-white border border-gray-200 rounded-xl shadow-sm w-[280px] p-6 text-center hover:shadow-md transition-all hover:border-blue-500"
            >
              {role.icon}
              <p
                style={{ color: role.textColor }}
                className="text-sm md:text-lg font-medium mb-6"
              >
                {role.title}
              </p>
              <button
                style={{ backgroundColor: role.buttonColor }}
                className="text-white py-2 px-6 rounded-lg w-full font-semibold hover:opacity-90 cursor-pointer"
                onClick={() => openModal(role.title)}
              >
                Volunteer
              </button>
            </div>
          ))}
        </div>
      </section>

      <VolunteerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        roleTitle={selectedRole}
      />
    </>
  );
}
