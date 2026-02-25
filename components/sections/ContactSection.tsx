import React from "react";
import z from "zod";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input, Button, Textarea } from "@heroui/react";
import { IoLocationSharp } from "react-icons/io5";
import { FaLocationArrow } from "react-icons/fa6";
import { usePostContact } from "@/hooks/contact";
import Image from "next/image";
import { Contact } from "lucide-react";
import { addToast } from "@heroui/react";

const createContactSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address").min(1, "Email is required"),
  message: z.string().min(1, "Message is required"),
});

export type Contact = z.infer<typeof createContactSchema>;

export default function ContactSection() {
  const {
    isPending: isLoading,
    contactMutate,
  } = usePostContact();

  const form = useForm<Contact>({
    resolver: zodResolver(createContactSchema),
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
  });

  return (
    <section className="min-h-screen">
      <div className="flex justify-start gap-2 mt-10 ">
        <div className="w-[75px] h-[8px] bg-[#043E91]" />
        <div className="relative top-[-21] left-0">
          <h2 className="text-[24px] md:text-[32px] font-semibold">
            Contact Us
          </h2>

          <p className="text-[16px] md:text-[20px]">BOAT Foundation, Nigeria</p>
          <div className="flex items-center gap-2">
            <IoLocationSharp />
            <p>Main Office: 15, McWen Street, Sabo Yaba, Lagos, Nigeria.</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col md:flex-row justify-between items-center gap-10 w-full p-5 md:p-20">
        {/* left side */}

        <div className="flex flex-col w-full md:w-[580px]">
          <h3 className="text-[20px] text-center md:text-[24px] font-medium mb-6">
            Write us a message, we’d love to hear from you
          </h3>

          <form className="flex flex-col gap-5"
            onSubmit={form.handleSubmit((values) => {
              contactMutate(values, {
                onSuccess: (res) => {
                  addToast({
                    title: "Message Sent",
                    description: res?.data?.message ?? "Message sent successfully",
                    color: "success"
                  })
                  form.reset();
                },
                onError: (err) => {
                  addToast({
                    title: "Submission failed",
                    description: err?.response?.data?.message,
                    color: "danger"
                  })
                }
              })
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
                      errorMessage={
                        form.formState.errors.email?.message
                      }
                      isInvalid={!!form.formState.errors.email}
                    />
                  </div>
                </div>
              )}
            />

            <Controller
              control={form.control}
              name="message"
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
                      errorMessage={form.formState.errors.message?.message}
                      isInvalid={!!form.formState.errors.message}
                    />
                  </div>
                </div>
              )}
            />

            <Button
              disabled={isLoading}
              type="submit"
              isLoading={isLoading}
              className="flex items-center justify-center gap-2 bg-[#0156CF] hover:bg-[#0149b5] text-white font-semibold py-3 px-6 rounded-md transition-all duration-300 cursor-pointer"
            >
              <FaLocationArrow />
              Send Message
            </Button>
          </form>
        </div>

        {/* right side */}
        <div className="bg-[#E6F1FF] p-6 rounded-lg">
          <Image src="/contact.png" width={450} height={500} alt="contact" />
        </div>
      </div>
    </section>
  );
}
