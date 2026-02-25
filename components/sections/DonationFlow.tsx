"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { RiLock2Fill } from "react-icons/ri";
import DonationModal from "@/app/donation/DonationModal";
import PaystackPop from "@paystack/inline-js";
import { addToast } from "@heroui/react";

export default function DonationFlow() {
  const [step, setStep] = useState<number>(1);
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null);
  const [donationType, setDonationType] = useState<"once" | "monthly">("once");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [donorEmail, setDonorEmail] = useState("");
  const [manualAmount, setManualAmount] = useState<string>("");
  const [dedicate, setDedicate] = useState(false);
  const [dedicateName, setDedicateName] = useState("");
  const [rel, setRel] = useState("");
  const [phone, setPhone] = useState("");
  const [reason, setReason] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };
  const handleBack = () => setStep(1);

  // const cards = [
  //   {
  //     image: "/visa.png",
  //   },
  //   {
  //     image: "/mc.png",
  //   },
  //   {
  //     image: "/verve.png",
  //   },
  // ];

  function handleOpenModal() {
    setIsModalOpen(true);
  }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  const getFinalAmount = () => {
    if (manualAmount) return Number(manualAmount);

    if (selectedAmount) return selectedAmount;
    return 0;
  };

  const handlePaystackPayment = () => {
    const finalAmount = getFinalAmount();

    if (!finalAmount || finalAmount <= 0) {
      addToast({
        description: "Please select or enter a valid amount",
        color: "warning",
      });
      return;
    }

    if (!donorEmail) {
      addToast({
        description: "Please enter your email",
        color: "warning",
      });
      return;
    }

    const paystack = new PaystackPop();

    paystack.newTransaction({
      key: process.env.NEXT_PUBLIC_PAYSTACK_PUBLIC_KEY,
      amount: finalAmount * 100,
      email: donorEmail,
      name: "BOAT Foundation Donation",
      metadata: {
        custom_fields: [
          {
            display_name: "Donation Type",
            variable_name: "donation_type",
            value: donationType,
          },
        ],
      },

      onSuccess: (transaction: Record<string, unknown>) => {
        console.log("Payment success:", transaction);
        addToast({
          title: "",
          description: "Donation Successful",
          color: "success",
        });
        setIsModalOpen(false);
        if (dedicate === true) {
          setStep(3);
        } else {
          setStep(1);
        }
      },

      onCancel: () => {
        addToast({
          title: "",
          description: "Payment cancelled",
          color: "danger",
        });
      },
    });
  };

  const handleDonate = async () => {
    try {
      setIsLoading(true);

      if (!dedicateName || !rel || !phone || !reason) {
        addToast({
          title: "",
          description: "All fields are required",
          color: "warning",
        });

        return;
      }

      handleOpenModal();
    } catch (err) {
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <section className="min-h-screen flex justify-center items-center bg-gray-50 p-4">
        <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-2xl overflow-hidden w-full max-w-5xl">
          {/* LEFT SECTION */}
          <div className="w-full md:w-1/2 bg-white flex flex-col justify-between">
            <img
              src="/smile2.png"
              alt="Donation impact"
              className="w-full h-[250px] md:h-[280px] object-cover"
            />
            <div className="p-6">
              <h3 className="text-[#0156CF] font-bold mb-1">BOAT Foundation</h3>
              <h2 className="text-[20px] font-bold mb-3 leading-snug">
                Your Donation Will Save Lives
              </h2>
              <p className="text-gray-700 mb-6 text-[15px] leading-relaxed">
                Our work is made possible by donors who believe in our shared
                mission —{" "}
                <strong>
                  No African should die because they cannot afford medical
                  supplies.
                </strong>
              </p>

              <p className="text-[14px] text-[#1C4075] mb-3">
                Where will my money go to?
              </p>

              {/* Percentage Circles Box */}
              <div className="border border-[#0156CF] rounded-xl p-4 flex justify-center items-center">
                <div className="grid grid-cols-3 gap-5 md:gap-15 w-full max-w-md">
                  {[
                    { title: "Healthcare", value: "100%" },
                    { title: "Education", value: "100%" },
                    { title: "Women Empowerment", value: "100%" },
                  ].map((item, idx) => (
                    <div
                      key={idx}
                      className="text-center flex flex-col items-center"
                    >
                      <div className="w-12 h-12 md:w-16 md:h-16 rounded-full border-4 border-[#0156CF] flex items-center justify-center mb-2">
                        <span className="text-[12px] md:text-[14px]">
                          {item.value}
                        </span>
                      </div>
                      <p className="text-[10px] md:text-[12px] leading-tight">
                        {item.title}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full md:w-1/2 bg-white p-8 flex flex-col justify-between"
          >
            {step === 1 ? (
              <>
                {/* Step 1: Choose Amount */}
                <div className="">
                  {/* Header with lock and logo */}
                  <div className="flex items-center justify-around mb-6">
                    <img
                      src="/dl.png"
                      alt="Boat logo"
                      className="h-20 w-auto object-contain"
                    />
                    <div className="flex items-center gap-2">
                      <RiLock2Fill size={20} />
                      <h3 className="font-bold text-[12px] md:text-lg">
                        Secured Donation
                      </h3>
                    </div>
                  </div>

                  {/* Donation Type Toggle */}
                  <div className="flex justify-center items-center">
                    <div className="flex justify-center items-center w-[250px] border border-[#0156CF] rounded-lg p-1 mb-6 gap-2">
                      <button
                        onClick={() => setDonationType("once")}
                        className={` p-3 rounded-md font-semibold text-[14px] ${
                          donationType === "once"
                            ? "bg-[#0156CF] text-white"
                            : "text-[#0156CF]"
                        }`}
                      >
                        Donate Once
                      </button>
                      <button
                        onClick={() => setDonationType("monthly")}
                        className={` p-2 rounded-md font-semibold text-[14px] ${
                          donationType === "monthly"
                            ? "bg-[#0156CF] text-white"
                            : "text-[#0156CF]"
                        }`}
                      >
                        Monthly
                      </button>
                    </div>
                  </div>

                  {/* Amount Grid */}
                  <div className="grid grid-cols-3 gap-3 mb-4">
                    {[10000, 20000, 50000, 100000, 200000, 500000].map(
                      (amt) => (
                        <button
                          key={amt}
                          onClick={() => setSelectedAmount(amt)}
                          className={`py-3 rounded-lg border text-[10px] md:text-sm ${
                            selectedAmount === amt
                              ? "bg-[#0156CF] text-white border-[#0156CF]"
                              : "border-blue-300  hover:border-[#0156CF]"
                          }`}
                        >
                          NGN {amt.toLocaleString()}
                        </button>
                      )
                    )}
                  </div>

                  {/* Manual Input */}
                  <div className="relative mb-5">
                    <span className="absolute left-4 top-3 text-gray-500 text-sm">
                      NGN
                    </span>
                    <input
                      type="number"
                      placeholder="Enter amount manually"
                      value={manualAmount}
                      onChange={(e) => {
                        setManualAmount(e.target.value);
                        setSelectedAmount(null);
                      }}
                      className="w-full pl-14 border border-gray-300 rounded-lg py-3 text-gray-700 text-sm"
                    />
                  </div>

                  {/* Options */}
                  <div className="flex flex-col gap-2 text-sm mb-6">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" /> Donate anonymously
                    </label>
                    <label className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={dedicate}
                        onChange={(e) => setDedicate(e.target.checked)}
                      />{" "}
                      Dedicate this donation
                    </label>
                  </div>
                </div>

                {/* Buttons */}
                <div className="flex justify-between items-center gap-3">
                  {/* <button className=" bg-[#169D86] text-[#fff] font-semibold py-3 px-4 rounded-lg w-1/3">
                    Share
                  </button> */}
                  <button
                    onClick={handleNext}
                    className="bg-[#0156CF] text-white font-semibold py-3 px-4 rounded-lg w-full"
                  >
                    Donate{" "}
                    {getFinalAmount()
                      ? `NGN ${getFinalAmount()?.toLocaleString()}`
                      : ""}
                  </button>
                </div>
              </>
            ) : step === 2 ? (
              <>
                {/* Step 2: Payment Info */}
                <div>
                  <div className="flex items-center justify-around mb-6">
                    <img
                      src="/dl.png"
                      alt="Boat logo"
                      className="h-20 w-auto object-contain"
                    />
                    <div className="flex items-center gap-2">
                      <RiLock2Fill size={20} />
                      <h3 className="font-bold text-lg">Secured Donation</h3>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-center mb-6">
                    You’re donating{" "}
                    <strong>
                      NGN {getFinalAmount()?.toLocaleString() || "0.00"}
                    </strong>{" "}
                    ({donationType === "once" ? "one-time" : "monthly"}).
                  </p>

                  {/* <p className="text-[12px] font-medium mb-2">
                    Select card type
                  </p>
                  <div className="flex justify-between mb-6">
                    {cards.map((card, index) => (
                      <img key={index} src={card.image} alt="card" />
                    ))}
                  </div> */}

                  <form className="flex flex-col gap-4">
                    <div className="">
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={donorEmail}
                        onChange={(e) => setDonorEmail(e.target.value)}
                        required
                        className="w-full border border-gray-300 rounded-lg py-3 px-3"
                      />
                    </div>
                  </form>
                </div>

                <div className="flex justify-between gap-3 pt-6">
                  <button
                    onClick={handleBack}
                    className="border border-[#0156CF] text-[#0156CF] font-semibold py-3 px-4 rounded-lg w-1/3"
                  >
                    Back
                  </button>
                  <button
                    onClick={handlePaystackPayment}
                    className="bg-[#0156CF] text-white font-semibold py-3 px-4 rounded-lg w-2/3"
                  >
                    Proceed
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Step 3: Dedication Info */}
                <div>
                  <div className="flex items-center justify-around mb-6">
                    <img
                      src="/dl.png"
                      alt="Boat logo"
                      className="h-20 w-auto object-contain"
                    />
                    <div className="flex items-center gap-2">
                      <RiLock2Fill size={20} />
                      <h3 className="font-bold text-lg">Secured Donation</h3>
                    </div>
                  </div>

                  <p className="text-[16px] text-center mb-6">
                    Enter the details of the person you’d like to dedicate this
                    donation to
                  </p>

                  <form className="flex flex-col gap-4">
                    <input
                      type="text"
                      placeholder="Enter name"
                      value={dedicateName}
                      onChange={(e) => setDedicateName(e.target.value)}
                      className="border border-gray-300 rounded-lg py-3 px-3"
                    />
                    <input
                      type="text"
                      placeholder="Relationship"
                      value={rel}
                      onChange={(e) => setRel(e.target.value)}
                      className="border border-gray-300 rounded-lg py-3 px-3"
                    />
                    <input
                      type="text"
                      placeholder="Email or phone number"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="border border-gray-300 rounded-lg py-3 px-3"
                    />
                    <input
                      type="text"
                      placeholder="Reason for dedicating"
                      value={reason}
                      onChange={(e) => setReason(e.target.value)}
                      className="border border-gray-300 rounded-lg py-3 px-3"
                    />
                  </form>
                </div>

                <div className="flex justify-center gap-3 pt-6">
                  <button
                    onClick={handleDonate}
                    disabled={isLoading}
                    className="bg-[#0156CF] text-white font-semibold py-3 px-4 rounded-lg w-full"
                  >
                    {isLoading ? "Dedicating" : "Dedicate"}
                  </button>
                </div>
              </>
            )}
          </motion.div>
        </div>
      </section>

      <DonationModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}
