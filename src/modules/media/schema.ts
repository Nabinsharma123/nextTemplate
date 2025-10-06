import { TCommonModel } from "../core/schema";

export type TMediaModel = {
  Doc: {
    id: string;
    name: string;
    fileId: string;
    createdAt: string;
  };

  CreateMedia: FormData;

  CreateMediaResponse: TCommonModel["BaseApiResponse"] & {
    data: {
      fileId: string;
    };
  };

  GetAllMediaResponse: TCommonModel["BaseApiResponse"] & {
    data: {
      docs: TMediaModel["Doc"][];
      meta: TCommonModel["PaginatedMetaResponse"];
    };
  };
};
