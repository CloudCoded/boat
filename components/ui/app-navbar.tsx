"use client";

import React, { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import navigationRoutes from "@/utils/navigationRoutes";
import logo from "@/public/boatlogo.png";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import AppModal from "./AppModal";
import InvolvedModal from "@/app/(Home)/get-involved/InvolvedModal";

export function AppNavbar({ ...props }: React.ComponentProps<"nav">) {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const data = {
    navMain: [
      {
        title: "Home",
        url: navigationRoutes.boat,
        isActive: pathname === navigationRoutes.boat,
      },
      {
        title: "Donate",
        url: navigationRoutes.donate,
        isActive: pathname.startsWith(navigationRoutes.donate),
      },
      {
        title: "Impact",
        url: navigationRoutes.impact,
        isActive: pathname.startsWith(navigationRoutes.impact),
      },
      {
        title: "Get Involved",
        url: navigationRoutes.involved,
        isActive: pathname.startsWith(navigationRoutes.involved),
      },
      {
        title: "Learn More",
        url: navigationRoutes.learn,
        isActive: pathname.startsWith(navigationRoutes.learn),
      },
      {
        title: "Contact Us",
        url: navigationRoutes.contact,
        isActive: pathname.startsWith(navigationRoutes.contact),
      },
    ],
  };

  useEffect(() => {
    setIsModalOpen(false)
  }, [pathname]);

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <>
      <nav
        {...props}
        className="flex items-center justify-between py-1 md:py-3 px-6 bg-white sticky top-0 z-50 shadow-md"
      >
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Image src={logo} alt="logo" className="w-[120px] h-auto" onClick={() => router.push("/")}/>
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-10 items-center text-[14px] text-black">
          {data.navMain.map((item) => (
            <li key={item.title}>
              <button
                onClick={() => router.push(item.url)}
                className={`transition-all duration-300 ${
                  item.isActive
                    ? "font-semibold text-[#1C4075] underline underline-offset-4"
                    : "hover:text-[#1C4075]"
                }`}
              >
                {item.title}
              </button>
            </li>
          ))}
        </ul>

        {/* Donate Button */}
        <div className="hidden md:block">
          <button
            className="bg-[#1C4075] text-white text-[15px] py-2 px-6 rounded hover:bg-[#15325b] transition"
            onClick={handleOpenModal}
          >
            Donate Now
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-[#1C4075] focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Mobile Dropdown */}
        {menuOpen && (
          <div className="absolute top-[70px] left-0 w-full bg-white shadow-md flex flex-col items-start gap-4 px-6 py-4 md:hidden transition-all duration-300">
            {data.navMain.map((item) => (
              <button
                key={item.title}
                onClick={() => {
                  router.push(item.url);
                  setMenuOpen(false);
                }}
                className={`w-full text-left text-[15px] py-2 ${
                  item.isActive ? "font-semibold text-[#1C4075]" : "text-black"
                }`}
              >
                {item.title}
              </button>
            ))}
            <button
              className="bg-[#1C4075] text-white text-[15px] py-2 px-4 rounded w-full mt-2"
              onClick={handleOpenModal}
            >
              Donate Now
            </button>
          </div>
        )}
      </nav>

      {isModalOpen && (
        <AppModal
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          size="2xl"
          backdrop="blur"
        >
          <InvolvedModal />
        </AppModal>
      )}
    </>
  );
}
