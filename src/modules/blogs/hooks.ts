import { axiosInstance } from "@/lib/axiosIntance";
import endpoints from "@/lib/endpoints";
import { useQuery } from "@tanstack/react-query";
import { TCommonModel } from "../core/schema";

import { stringify } from "qs-esm";
import { BlogQueryKeysEnum } from "./keys";

export const useGetAllBlogs = (
  paginationPayload: TCommonModel["PaginationPayload"]
) => {
  return useQuery({
    queryKey: [
      BlogQueryKeysEnum.getAllBlogs,
      JSON.stringify(paginationPayload),
    ],
    queryFn: async () => {
      const res = await axiosInstance.get(
        `${endpoints.blogs.getAll}?${stringify({
          select: {
            title: true,
            heroImage: true,
          },
        })}`,
        {
          params: paginationPayload,
        }
      );
      return res.data;
    },
  });
};
