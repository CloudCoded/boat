"use client";
import React, { useState, useEffect } from "react";
import { z } from "zod";
import { Controller, useForm } from "react-hook-form";
import { Modal, ModalContent, ModalBody, Button, Input } from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { MdEmail, MdPerson } from "react-icons/md";
import { usePostVolunteer } from "@/hooks/volunteer";
import { addToast } from "@heroui/react";

const createVolunteerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z
    .string()
    .min(1, "Contact Number is required")
    .regex(
      /^(?:\+234|234|0)([789][01]\d{8})$/,
      "Invalid Nigerian phone number"
    ),
  email: z.string().email("Invalid email address"),
  type: z.string().min(1, "Role is required"),
});

export type Volunteer = z.infer<typeof createVolunteerSchema>;

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
  roleTitle?: string;
  onSubmit?: (volunteer: Volunteer) => void;
}

export default function VolunteerModal({
  isOpen,
  onClose,
  roleTitle,
  onSubmit,
}: VolunteerModalProps) {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { isPending, volunteerMutate } = usePostVolunteer();

  // console.log("roleTitle", roleTitle);

  const form = useForm<Volunteer>({
    resolver: zodResolver(createVolunteerSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      type: roleTitle ?? "",
    },
  });

  useEffect(() => {
    form.setValue("type", roleTitle ?? "");
  }, [roleTitle, form]);

  // console.log("form", form.formState.errors);
  const handleCloseAndReset = () => {
    setIsSubmitted(false);
    form.reset();
    onClose();
  };

  return (
    <Modal isDismissable={false} isOpen={isOpen} onOpenChange={onClose} size="lg">
      <ModalContent className="overflow-hidden rounded-[20px] p-0">
        <ModalBody className="space-y-6 p-6 text-center">
          {isSubmitted ? (
            <div className="flex flex-col items-center justify-center py-6">
              <p className="text-[16px] font-medium mb-6 text-gray-700 leading-relaxed">
                Thanks for volunteering to be a part of {roleTitle}. We’ll keep
                in touch.
              </p>

              <Button
                onPress={handleCloseAndReset}
                size="lg"
                className="w-full bg-[#0156CF] text-white rounded-[8px] h-[50px] font-semibold"
              >
                Back to Home
              </Button>
            </div>
          ) : (
            <>
              <div>
                <h2 className="text-[16px] md:text-[20px] font-bold mb-2">
                  Volunteering for {roleTitle}
                </h2>
                <p className="text-[12px] md:text-[15px] leading-snug">
                  Thank you for expressing interest in volunteering with BOAT
                  Foundation. Kindly fill in your contact details below for
                  easier communication.
                </p>
              </div>

              <form
                onSubmit={form.handleSubmit((values) => {
                  // console.log("values", values);
                  volunteerMutate(values, {
                    onSuccess: () => {
                      if (onSubmit) onSubmit(values);
                      setIsSubmitted(true);

                      form.reset({
                        name: "",
                        email: "",
                        phone: "",
                        type: roleTitle ?? "",
                      });
                    },

                    onError(err: any) {
                      addToast({
                        title: "Error",
                        description:
                          err?.response?.data?.message ||
                          "Something went wrong.",
                        color: "danger",
                      });
                    },
                  });
                })}
                className="flex flex-col gap-4 text-left "
              >
                <Controller
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <Input
                      placeholder="Name"
                      startContent={<MdPerson className=" text-lg" />}
                      {...field}
                      type="text"
                      radius="sm"
                      size="lg"
                      variant="bordered"
                      errorMessage={form.formState.errors.name?.message}
                      isInvalid={!!form.formState.errors.name}
                    />
                  )}
                />

                <Controller
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <Input
                      placeholder="Email Address"
                      startContent={<MdEmail className="text-lg" />}
                      {...field}
                      type="email"
                      radius="sm"
                      size="lg"
                      variant="bordered"
                      errorMessage={form.formState.errors.email?.message}
                      isInvalid={!!form.formState.errors.email}
                    />
                  )}
                />

                <Controller
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <Input
                      placeholder="Phone Number"
                      startContent={<MdEmail className="text-lg" />}
                      {...field}
                      type="text"
                      radius="sm"
                      size="lg"
                      variant="bordered"
                      errorMessage={form.formState.errors.phone?.message}
                      isInvalid={!!form.formState.errors.phone}
                    />
                  )}
                />

                {/* Submit */}
                <div className="flex jhttps://meet.google.com/hcd-yyiw-ujiustify-center pt-6">
                  <Button
                    disabled={isPending}
                    type="submit"
                    isLoading={isPending}
                    className="w-full h-[50px] text-white px-[51px] py-[18px] rounded-[5px] cursor-pointer bg-[#0156CF]"
                  >
                    Done
                  </Button>
                </div>
              </form>
            </>
          )}
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
