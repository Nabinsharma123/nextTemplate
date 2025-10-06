import { TCommonModel } from "../core/schema";

export enum AccountType {
  FREE = "free",
  PREMIUM = "premium",
}

export type TBatchModel = {
  Doc: {
    id: string;
    name: string;
  };

  CreateBatchPayload: {
    name: string;
  };

  UpdateBatchPayload: TBatchModel["CreateBatchPayload"];

  CreateBatchResponse: TCommonModel["BaseApiResponse"] & {
    data: TBatchModel["Doc"];
  };

  GetAllBatchResponse: TCommonModel["BaseApiResponse"] & {
    data: {
      docs: TBatchModel["Doc"][];
      meta: TCommonModel["PaginatedMetaResponse"];
    };
  };

  GetBatchResponse: TCommonModel["BaseApiResponse"] & {
    data: TBatchModel["Doc"];
  };
};
