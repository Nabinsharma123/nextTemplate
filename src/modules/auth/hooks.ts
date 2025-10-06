import { axiosInstance } from "@/lib/axiosIntance";
import endpoints from "@/lib/endpoints";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { AuthQueryKeysEnum } from "./keys";
import { TAuthModel } from "./schema";

export const useLogin = () => {
  return useMutation<
    TAuthModel["TGetLoggedInResponse"],
    Error,
    TAuthModel["TLogin"]
  >({
    mutationFn: async (payload: TAuthModel["TLogin"]) => {
      const res = await axiosInstance.post<TAuthModel["TGetLoggedInResponse"]>(
        endpoints.auth.login,
        payload
      );
      return res.data;
    },
  });
};

export const useLogoutAdmin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async () => {
      const res = await axiosInstance.post(endpoints.auth.logout);
      return res.data;
    },
    onSuccess: () => {
      queryClient.refetchQueries({
        queryKey: [AuthQueryKeysEnum.getCurrentLoggedInAdmin],
      });
    },
  });
};

export const useGetAdminProfile = () => {
  return useQuery<TAuthModel["TGetProfileDetailsResponse"], Error>({
    queryFn: async () => {
      const res = await axiosInstance.get<
        TAuthModel["TGetProfileDetailsResponse"]
      >(endpoints.auth.getProfileDetails);
      return res.data;
    },
    queryKey: [AuthQueryKeysEnum.getCurrentLoggedInAdmin],
    retry: false,
  });
};
