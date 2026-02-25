"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import feedingmom from "@/public/feedingmom.png";

export default function StoriesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.9; // scrolls ~90% of visible area
      scrollRef.current.scrollTo({
        left:
          direction === "left"
            ? scrollLeft - scrollAmount
            : scrollLeft + scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const stories = [
    {
      id: 1,
      title: "From Hopeless to Hopeful",
      content: `In the wake of the Jos building collapse, BOAT Foundation quickly stepped in to provide lifesaving medical supplies to those in urgent need. We delivered 70 pints of blood to the victims in Ola Hospital and Bingham University Teaching Hospital, ensuring they received the care they needed.

We reiterate our commitment to providing free supplies to those in need. To learn more about BOAT Foundation and join the cause, visit boatfund.org.

We are always on the lookout for opportunities to make the world a better place for everyone concerned. In the wake of the Jos building collapse, BOAT Foundation quickly stepped in to provide lifesaving medical supplies to those in urgent need.

We reiterate our commitment to providing free supplies to those in need. To learn more about BOAT Foundation and join the cause, visit boatfund.org.`,
      author: "Mrs Toke Manila",
    },
    {
      id: 2,
      title: "From Hopeless to Hopeful",
      content: `In the wake of the Jos building collapse, BOAT Foundation quickly stepped in to provide lifesaving medical supplies to those in urgent need. We delivered 70 pints of blood to the victims in Ola Hospital and Bingham University Teaching Hospital, ensuring they received the care they needed.

We reiterate our commitment to providing free supplies to those in need. To learn more about BOAT Foundation and join the cause, visit boatfund.org.

We are always on the lookout for opportunities to make the world a better place for everyone concerned. In the wake of the Jos building collapse, BOAT Foundation quickly stepped in to provide lifesaving medical supplies to those in urgent need.

We reiterate our commitment to providing free supplies to those in need. To learn more about BOAT Foundation and join the cause, visit boatfund.org.`,
      author: "Mrs Toke Manila",
    },
    {
      id: 3,
      title: "Restored Hope for Many",
      content: `BOAT Foundation continues to bring relief to families and hospitals in need through medical donations and partnerships. Together, we are saving lives and restoring hope.`,
      author: "Mrs Aisha Bello",
    },
  ];

  return (
    <section className="relative min-h-screen bg-[#F7FAFD] flex flex-col py-10 " id="stories">
      {/* Header */}
      <div className="flex items-center gap-2 mb-10">
        <div className="w-[60px] h-[5px] bg-[#1C4075]" />
        <h2 className="text-[20px] md:text-[28px] font-semibold">Beneficiary Stories</h2>
      </div>

      {/* Scroll buttons */}
      <button
        onClick={() => scroll("left")}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#1C4075] text-white rounded-full p-3 shadow-md hover:bg-[#15305c] transition-all"
      >
        <ChevronLeft size={24} />
      </button>

      <button
        onClick={() => scroll("right")}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#1C4075] text-white rounded-full p-3 shadow-md hover:bg-[#15305c] transition-all"
      >
        <ChevronRight size={24} />
      </button>

      {/* Scrollable container */}
      <div
        ref={scrollRef}
        className="flex overflow-x-auto gap-8 p-5 scroll-smooth scrollbar-hide px-20"
      >
        {stories.map((story) => (
          <div
            key={story.id}
            className="min-w-[400px] max-w-[450px] bg-white rounded-xl shadow-md flex-shrink-0"
          >
            <div className="relative w-full h-[250px]">
              <Image
                src={feedingmom}
                alt={story.title}
                fill
                className="rounded-t-xl object-cover"
              />
            </div>

            <div className="p-5">
              <h3 className="font-semibold text-lg mb-3">{story.title}</h3>
              <p className="text-sm leading-relaxed text-gray-700 whitespace-pre-line">
                {story.content}
              </p>
              <p className="font-semibold mt-5">{story.author}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
