import { axiosInstance } from "@/lib/axiosIntance";
import endpoints from "@/lib/endpoints";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TCommonModel } from "../core/schema";
import { BatchQueryKeysEnum } from "./keys";
import { TBatchModel } from "./schema";

export const useGetAllBatch = (
  paginationPayload: TCommonModel["PaginationPayload"]
) => {
  return useQuery<TBatchModel["GetAllBatchResponse"], Error>({
    queryKey: [
      BatchQueryKeysEnum.getAllBatch,
      JSON.stringify(paginationPayload),
    ],
    queryFn: async () => {
      const res = await axiosInstance.post<TBatchModel["GetAllBatchResponse"]>(
        endpoints.batch.getAll,
        paginationPayload
      );
      return res.data;
    },
  });
};

export const useCreateBatch = () => {
  const query = useQueryClient();
  return useMutation<
    TBatchModel["CreateBatchResponse"],
    Error,
    TBatchModel["CreateBatchPayload"]
  >({
    mutationKey: [BatchQueryKeysEnum.createBatch],
    mutationFn: async (payload: TBatchModel["CreateBatchPayload"]) => {
      const res = await axiosInstance.post<TBatchModel["CreateBatchResponse"]>(
        endpoints.batch.create,
        payload
      );

      return res?.data;
    },
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: [BatchQueryKeysEnum.getAllBatch],
      });
    },
  });
};

export const useGetBatch = (id: string) => {
  return useQuery<TBatchModel["GetBatchResponse"], Error>({
    queryKey: [BatchQueryKeysEnum.getBatch, id],
    queryFn: async () => {
      const res = await axiosInstance.get<TBatchModel["GetBatchResponse"]>(
        endpoints.batch.get(id)
      );
      return res.data;
    },
  });
};

export const useUpdateBatch = () => {
  const query = useQueryClient();
  return useMutation<
    TBatchModel["CreateBatchResponse"],
    Error,
    { id: string; payload: TBatchModel["UpdateBatchPayload"] }
  >({
    mutationKey: [BatchQueryKeysEnum.createBatch],
    mutationFn: async (data: {
      id: string;
      payload: TBatchModel["UpdateBatchPayload"];
    }) => {
      const res = await axiosInstance.patch<TBatchModel["CreateBatchResponse"]>(
        endpoints.batch.update(data?.id),
        data?.payload
      );

      return res?.data;
    },
    onSuccess: (_, { id }) => {
      query.invalidateQueries({
        queryKey: [BatchQueryKeysEnum.getAllBatch],
      });

      query.invalidateQueries({
        queryKey: [BatchQueryKeysEnum.getBatch, id],
      });
    },
  });
};

export const useDeleteBatch = () => {
  const query = useQueryClient();

  return useMutation({
    mutationKey: [BatchQueryKeysEnum.deleteBatch],
    mutationFn: async (id: string) => {
      const res = await axiosInstance.delete(endpoints.batch.delete(id));
      return res?.data;
    },
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: [BatchQueryKeysEnum.getAllBatch],
      });
    },
  });
};
