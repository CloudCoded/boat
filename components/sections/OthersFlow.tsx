"use client";
import React, { useState } from "react";
import z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input, Button, Textarea } from "@heroui/react";
import { motion } from "framer-motion";
import { RiLock2Fill } from "react-icons/ri";
import DonationModal from "@/app/donation/DonationModal";
import { usePostOthers } from "@/hooks/Others";
import { addToast } from "@heroui/react";

const createOthersSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  phone: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      /^(?:\+234|234|0)([789][01]\d{8})$/,
      "Invalid Nigerian phone number"
    ),
  items: z.string().min(1, "Items is required"),
});

export type OthersSchema = z.infer<typeof createOthersSchema>;

export default function OthersFlow() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { isPending, othersMutate } = usePostOthers();
  const form = useForm<OthersSchema>({
    resolver: zodResolver(createOthersSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      items: "",
    },
  });

  // function handleOpenModal() {
  //   setIsModalOpen(true);
  // }

  function handleCloseModal() {
    setIsModalOpen(false);
  }

  return (
    <>
      <section className="min-h-screen flex justify-center items-center bg-gray-50 p-4">
        <div className="flex flex-col md:flex-row bg-white shadow-lg rounded-2xl overflow-hidden w-full max-w-5xl">
          {/* LEFT SECTION */}
          <div className="w-full md:w-1/2 bg-white flex flex-col justify-between">
            <img
              src="/balot.png"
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
            </div>
          </div>

          {/* RIGHT SECTION */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full md:w-1/2 bg-white p-8 flex flex-col justify-between"
          >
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

                <form
                  className="flex flex-col gap-4"
                  onSubmit={form.handleSubmit((values) => {
                    othersMutate(values, {
                      onSuccess: (res: any) => {
                        addToast({
                          title: "Message Sent",
                          description:
                            res?.data?.message ?? "Message sent successfully",
                          color: "success",
                        });
                        form.reset();
                      },

                      onError: (err: any) => {
                        addToast({
                          title: "Submission failed",
                          description: err?.response?.data?.message,
                          color: "danger",
                        });
                      },
                    });
                  })}
                >
                  <Controller
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <div>
                        <div>
                          <Input
                            labelPlacement="outside"
                            placeholder="Name"
                            {...field}
                            type="text"
                            radius="sm"
                            className="bg-[#F7FAFD]"
                            size="lg"
                            errorMessage={form.formState.errors.name?.message}
                            isInvalid={!!form.formState.errors.name}
                          />
                        </div>
                      </div>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <div>
                        <div>
                          <Input
                            labelPlacement="outside"
                            placeholder="Email Address"
                            {...field}
                            type="email"
                            radius="sm"
                            className="bg-[#F7FAFD]"
                            size="lg"
                            errorMessage={form.formState.errors.email?.message}
                            isInvalid={!!form.formState.errors.email}
                          />
                        </div>
                      </div>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <div>
                        <div>
                          <Input
                            labelPlacement="outside"
                            placeholder="Phone"
                            {...field}
                            type="phone"
                            radius="sm"
                            className="bg-[#F7FAFD]"
                            size="lg"
                            errorMessage={form.formState.errors.phone?.message}
                            isInvalid={!!form.formState.errors.phone}
                          />
                        </div>
                      </div>
                    )}
                  />

                  <Controller
                    control={form.control}
                    name="items"
                    render={({ field }) => (
                      <div>
                        <div>
                          <Textarea
                            labelPlacement="outside"
                            placeholder="Enter Message"
                            {...field}
                            type="text"
                            radius="sm"
                            className="bg-[#F7FAFD]"
                            size="lg"
                            errorMessage={form.formState.errors.items?.message}
                            isInvalid={!!form.formState.errors.items}
                          />
                        </div>
                      </div>
                    )}
                  />

                  <Button
                    disabled={isPending}
                    type="submit"
                    isLoading={isPending}
                    className="flex items-center justify-center gap-2 bg-[#0156CF] hover:bg-[#0149b5] text-white font-semibold py-3 px-6 rounded-md transition-all duration-300 cursor-pointer"
                  >
                    Done
                  </Button>
                </form>
              </div>
            </>
          </motion.div>
        </div>
      </section>

      <DonationModal isOpen={isModalOpen} onClose={handleCloseModal} />
    </>
  );
}
