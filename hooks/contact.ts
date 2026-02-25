import getContactService from "@/services/api/contact.service";
import { useMutation } from "@tanstack/react-query";

export const usePostContact = () => {
  const {
    isPending,
    mutate: contactMutate,
    error,
    isSuccess,
    isError,
    data,
  } = useMutation({
    mutationFn: (payload: { name: string; email: string; message: string }) =>
      getContactService.postContact(payload),
    mutationKey: ["contact-details"],

    onError: (error: {
      response: {
        data: {
          message: string;
          status: string;
        };
      };
    }) => {
      console.log(error.response.data.message);
    },
  });

  return {
    isPending,
    contactMutate,
    error,
    isSuccess,
    isError,
    data,
  };
};
