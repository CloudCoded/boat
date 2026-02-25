"use client";
import React from "react";
import { Modal, ModalContent, ModalBody, Button } from "@heroui/react";
import { useRouter } from "next/navigation";


interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function DonationModal({
  isOpen,
  onClose,
}: DonationModalProps) {
  const router = useRouter();

  return (
    <Modal
      isDismissable={false}
      isOpen={isOpen}
      onOpenChange={onClose}
      size="lg"
    >
      <ModalContent className="overflow-hidden rounded-[20px] p-0">
        <ModalBody className="space-y-6 p-6 text-center">
      
            <div className="flex flex-col items-center justify-center py-6">
              <p className="text-[18px] font-medium mb-6 leading-relaxed">
               Thank you for choosing to be a part of us. We appreciate your thoughtful donation.
              </p>

              <Button
                size="lg"
                className="w-full bg-[#0156CF] text-white rounded-[8px] h-[50px] font-semibold"
                onPress={() => router.push("/")}
              >
                Back to Home
              </Button>
            </div>
        </ModalBody>
      </ModalContent>
    </Modal>
  );
}
