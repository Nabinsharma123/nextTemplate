import { axiosInstance } from "@/lib/axiosIntance";
import endpoints from "@/lib/endpoints";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { BatchQueryKeysEnum } from "../batch/keys";
import { TCommonModel } from "../core/schema";
import { StudentQueryKeysEnum } from "./keys";
import { TStudentModel } from "./schema";

export const useGetAllStudent = (
  paginationPayload: TCommonModel["PaginationPayload"]
) => {
  return useQuery<TStudentModel["GetAllStudentResponse"], Error>({
    queryKey: [
      StudentQueryKeysEnum.getAllStudent,
      JSON.stringify(paginationPayload),
    ],
    queryFn: async () => {
      const res = await axiosInstance.post<
        TStudentModel["GetAllStudentResponse"]
      >(endpoints.student.getAll, paginationPayload);
      return res.data;
    },
  });
};

export const useCreateStudent = () => {
  const query = useQueryClient();
  return useMutation<
    TStudentModel["CreateStudentResponse"],
    Error,
    TStudentModel["CreateStudentPayload"]
  >({
    mutationKey: [StudentQueryKeysEnum.createStudent],
    mutationFn: async (payload: TStudentModel["CreateStudentPayload"]) => {
      const res = await axiosInstance.post<
        TStudentModel["CreateStudentResponse"]
      >(endpoints.student.create, payload);

      return res?.data;
    },
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: [StudentQueryKeysEnum.getAllStudent],
      });
    },
  });
};

export const useGetBatch = (id: string) => {
  return useQuery<TStudentModel["GetStudentResponse"], Error>({
    queryKey: [BatchQueryKeysEnum.getBatch, id],
    queryFn: async () => {
      const res = await axiosInstance.get<TStudentModel["GetStudentResponse"]>(
        endpoints.batch.get(id)
      );
      return res.data;
    },
  });
};

export const useDeleteStudent = () => {
  const query = useQueryClient();

  return useMutation({
    mutationKey: [StudentQueryKeysEnum.deleteStudent],
    mutationFn: async (id: string) => {
      const res = await axiosInstance.delete(endpoints.student.delete(id));
      return res?.data;
    },
    onSuccess: () => {
      query.invalidateQueries({
        queryKey: [StudentQueryKeysEnum.getAllStudent],
      });
    },
  });
};
