"use client";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { addToast } from "@heroui/react";

export default function QuestionnairePage() {
  const router = useRouter();

  const [answers, setAnswers] = useState<{ [key: string]: string }>({});
  const [medication, setMedication] = useState("");

  const handleAnswer = (question: string, answer: string) => {
    setAnswers((prev) => ({ ...prev, [question]: answer }));
  };

  const questions = [
    "Are you between the ages of 18 and 65?",
    "Do you weigh at least 50 kg (110 lbs)?",
    "Have you had a cold, fever, or any infection in the last 14 days?",
    "Have you had any major surgery, blood transfusion, or received an organ transplant in the past 6 months?",
    "Have you been diagnosed with or treated for hepatitis B, hepatitis C, or HIV/AIDS?",
    "Are you currently taking any medication or undergoing any medical treatment?",
    "For female donors: Are you currently pregnant, breastfeeding, or have you had a baby in the last 6 months?",
    "Have you gotten a tattoo, piercing, or acupuncture in the past 6 months?",
    "Have you consumed alcohol or recreational drugs in the past 24 hours?",
    "Have you donated blood in the past 3 months (for men) or 4 months (for women)?",
  ];

  return (
    <section className="min-h-screen bg-gray-50 p-6 md:p-10">
      <button
        onClick={() => router.back()}
        className="text-sm text-gray-600 flex items-center gap-1 mb-4 hover:text-blue-600 cursor-pointer"
      >
        <MdKeyboardArrowLeft size={30} />
        Go back
      </button>

      <h1 className="text-2xl md:text-3xl font-semibold text-center mb-10">
        Blood Donation Eligibility Questionnaire
      </h1>

      <div className="flex flex-col gap-6 max-w-3xl mx-auto">
        {questions.map((q, i) => (
          <div
            key={i}
            className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm"
          >
            <p className="text-gray-800 mb-4 font-medium">
              {i + 1}. {q}
            </p>
            <div className="flex flex-wrap justify-end gap-3">
              {i === 6 ? (
                <>
                  <button
                    onClick={() => handleAnswer(q, "Yes")}
                    className={`px-5 py-2 rounded-md border ${
                      answers[q] === "Yes"
                        ? "bg-blue-600 text-white"
                        : "border-gray-300 text-gray-700"
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => handleAnswer(q, "No")}
                    className={`px-5 py-2 rounded-md border ${
                      answers[q] === "No"
                        ? "bg-blue-600 text-white"
                        : "border-gray-300 text-gray-700"
                    }`}
                  >
                    No
                  </button>
                  <button
                    onClick={() => handleAnswer(q, "Not applicable")}
                    className={`px-5 py-2 rounded-md border ${
                      answers[q] === "Not applicable"
                        ? "bg-blue-600 text-white"
                        : "border-gray-300 text-gray-700"
                    }`}
                  >
                    Not applicable
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => handleAnswer(q, "Yes")}
                    className={`px-5 py-2 rounded-md border ${
                      answers[q] === "Yes"
                        ? "bg-blue-600 text-white"
                        : "border-gray-300 text-gray-700"
                    }`}
                  >
                    Yes
                  </button>
                  <button
                    onClick={() => handleAnswer(q, "No")}
                    className={`px-5 py-2 rounded-md border ${
                      answers[q] === "No"
                        ? "bg-blue-600 text-white"
                        : "border-gray-300 text-gray-700"
                    }`}
                  >
                    No
                  </button>
                </>
              )}
            </div>

            {/* Medication Input */}
            {i === 5 && (
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Please specify"
                  value={medication}
                  onChange={(e) => setMedication(e.target.value)}
                  className="w-full md:w-1/2 border border-black-300 rounded-md p-2"
                />
              </div>
            )}
          </div>
        ))}

        {/* Subscription Question */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
          <p className="text-gray-800 mb-4 font-medium">
            Would you like to receive updates about future blood drives or
            events from BOAT Foundation?
          </p>
          <div className="flex justify-end gap-3">
            <button
              onClick={() => handleAnswer("updates", "Yes")}
              className={`px-5 py-2 rounded-md border ${
                answers["updates"] === "Yes"
                  ? "bg-blue-600 text-white"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              Yes
            </button>
            <button
              onClick={() => handleAnswer("updates", "No")}
              className={`px-5 py-2 rounded-md border ${
                answers["updates"] === "No"
                  ? "bg-blue-600 text-white"
                  : "border-gray-300 text-gray-700"
              }`}
            >
              No
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <button
          onClick={() => {
            console.log(answers, medication);
            addToast({
              title: "Questionnaire submitted",
              description: "Thank you! Your response has been recorded.",
              color: "success",
            });

            router.push("/")
          }}
          className="w-full md:w-full mx-auto mt-4 bg-[#0156CF] hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg transition"
        >
          Submit
        </button>
      </div>
    </section>
  );
}
