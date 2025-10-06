import { axiosInstance } from "@/lib/axiosIntance";
import endpoints from "@/lib/endpoints";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TCommonModel } from "../core/schema";
import { PaymentQueryKeysEnum } from "./keys";
import { TPaymentModel } from "./schema";

export const useGetAllPayments = (
  paginationPayload: TCommonModel["PaginationPayload"]
) => {
  return useQuery({
    queryKey: [
      PaymentQueryKeysEnum.getAllPayments,
      JSON.stringify(paginationPayload),
    ],
    queryFn: async () => {
      const res = await axiosInstance.post<
        TPaymentModel["GetAllPaymentsResponse"]
      >(endpoints.payments.getAll, paginationPayload);
      return res.data;
    },
  });
};

export const useCreatePayment = () => {
  const query = useQueryClient();
  return useMutation<
    TPaymentModel["Doc"],
    Error,
    TPaymentModel["CreatePaymentPayload"]
  >({
    mutationKey: [PaymentQueryKeysEnum.createPayment],
    mutationFn: async (payload: TPaymentModel["CreatePaymentPayload"]) => {
      const res = await axiosInstance.post<TPaymentModel["Doc"]>(
        endpoints.payments.create,
        payload
      );

      return res?.data;
    },
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: [PaymentQueryKeysEnum.getAllPayments],
      });
    },
  });
};
