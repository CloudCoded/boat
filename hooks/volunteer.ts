import getVolunteerService from "@/services/api/volunteer.service";
import { useMutation } from "@tanstack/react-query";

export const usePostVolunteer = () => {
  const {
    isPending,
    mutate: volunteerMutate,
    error,
    isSuccess,
    isError,
    data,
  } = useMutation({
    mutationFn: (payload: {
      name: string;
      email: string;
      phone: string;
      type: string;
    }) => getVolunteerService.postVolunteer(payload),
    mutationKey: ["volunteer"],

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
    volunteerMutate,
    error,
    isSuccess,
    isError,
    data,
  };
};