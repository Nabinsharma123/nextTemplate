import { axiosInstance } from "@/lib/axiosIntance";
import endpoints from "@/lib/endpoints";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { TCommonModel } from "../core/schema";
import { MediaQueryKeysEnum } from "./keys";
import { TMediaModel } from "./schema";

export const useGetAllMedia = (
  paginationPayload: TCommonModel["PaginationPayload"]
) => {
  return useQuery({
    queryKey: [
      MediaQueryKeysEnum.getAllMedias,
      JSON.stringify(paginationPayload),
    ],
    queryFn: async () => {
      const res = await axiosInstance.post<TMediaModel["GetAllMediaResponse"]>(
        endpoints.media.getAll,
        paginationPayload
      );
      return res.data;
    },
  });
};

export const useCreateMedia = () => {
  const query = useQueryClient();
  return useMutation<TMediaModel["CreateMediaResponse"], Error, FormData>({
    mutationKey: [MediaQueryKeysEnum.createMedia],
    mutationFn: async (formData: FormData) => {
      const res = await axiosInstance.post<TMediaModel["CreateMediaResponse"]>(
        endpoints.media.create,
        formData
      );

      return res?.data;
    },
    onSuccess: () => {
      query.invalidateQueries({ queryKey: [MediaQueryKeysEnum.getAllMedias] });
    },
  });
};

export const useDeleteMedia = () => {
  const query = useQueryClient();

  return useMutation({
    mutationKey: [MediaQueryKeysEnum.deleteMedia],
    mutationFn: async (id: string) => {
      const res = await axiosInstance.delete(endpoints.media.delete(id));
      return res?.data;
    },
    onSuccess: () => {
      query.invalidateQueries({ queryKey: [MediaQueryKeysEnum.getAllMedias] });
    },
  });
};
