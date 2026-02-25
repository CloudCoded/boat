import React, { useState, useEffect } from "react";

export default function StrategySection() {
  const [isDesktop, setIsDesktop] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 1024);
      setIsMobile(window.innerWidth < 1024);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const strategies = [
    {
      id: 1,
      color: "bg-[#0156CF]",
      text: "Radical transparency through technology",
    },
    {
      id: 2,
      color: "bg-[#6D45A1]",
      text: "Collaborations with relevant healthcare and other stakeholders",
    },
    {
      id: 3,
      color: "bg-[#24C2A0]",
      text: "A grants and partnerships system that guarantees funding",
    },
    {
      id: 4,
      color: "bg-[#F2A623]",
      text: "Strategic partnership with service providers.",
    },
    {
      id: 5,
      color: "bg-[#C83DA6]",
      text: "Impact-focused, digitally enabled communications and engagement.",
    },
  ];

  return (
    <>
      {isDesktop && (
        <section className="relative min-h-screen flex items-center bg-white px-6 md:px-20 py-16 overflow-hidden">
          {/* Background Lines */}
          <img
            src="/es.png"
            alt="Background lines"
            className="absolute left-0 top-0 h-full object-contain pointer-events-none"
          />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-10 md:gap-20 lg:gap-60">
            {/* Left Side: Logo */}
            <div className="flex justify-center md:justify-start w-full md:w-auto">
              <img
                src="/im3.png"
                alt="Boat Foundation Logo"
                className="w-[180px] md:w-[220px] object-contain z-10"
              />
            </div>

            {/* Right Side: Text Content */}
            <div className="flex flex-col w-full md:w-[60%] ml-20">
              <h2 className="relative left-3 bottom-20 text-2xl md:text-3xl font-bold text-black mb-8">
                Our Strategy
              </h2>

              <div className="flex flex-col gap-5">
                {strategies.map((item) => (
                  <div
                    key={item.id}
                    className={`flex items-center gap-4 text-black 
    ${
      item.id === 1
        ? "relative left-10 bottom-17"
        : item.id === 2
        ? "relative left-14 bottom-10"
        : item.id === 3
        ? "relative left-15 bottom-3"
        : item.id === 4
        ? "relative left-14 top-4"
        : "relative left-8 top-9"
    }`}
                  >
                    <span
                      className={`${item.color} text-white font-bold w-7 h-7 flex items-center justify-center rounded-tl-md rounded-br-md text-sm`}
                    >
                      {item.id}.
                    </span>
                    <p className="text-[16px] leading-relaxed">{item.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {isMobile && (
        <section className="h-auto flex items-center bg-white px-6 py-10 overflow-hidden">
          <div className="flex flex-col w-full gap-5">
            <h2 className=" text-xl font-bold text-black ">Our Strategy</h2>

            <div className="flex flex-col gap-5">
              {strategies.map((item) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 text-black 
    `}
                >
                  <div
                    className={`${item.color} text-white font-bold w-7 h-7 flex items-center justify-center rounded-md text-sm`}
                  >
                    {item.id}.
                  </div>
                  <p className="text-[12px] leading-relaxed">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
