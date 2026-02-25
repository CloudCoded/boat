import getOthersService from "@/services/api/Others.service";
import { useMutation } from "@tanstack/react-query";

export const usePostOthers = () => {
  const {
    isPending,
    mutate: othersMutate,
    error,
    isSuccess,
    isError,
    data,
  } = useMutation({
    mutationFn: (payload: {
      name: string;
      email: string;
      phone: string;
      items: string;
    }) => getOthersService.postOthers(payload),
    mutationKey: ["others"],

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
    othersMutate,
    error,
    isSuccess,
    isError,
    data,
  };
};
