import { TCommonModel } from "../core/schema";

export enum AccountType {
  FREE = "free",
  PREMIUM = "premium",
}

export type TStudentModel = {
  Doc: {
    id: string;
    accountType: AccountType;
    batch: {
      id: string;
      name: string;
    };
    user: {
      email: string;
      name: string;
      phone: string;
      profileImage: string;
    };
  };

  CreateStudentPayload: FormData;

  CreateStudentResponse: TCommonModel["BaseApiResponse"] & {
    data: TStudentModel["Doc"];
  };

  GetAllStudentResponse: TCommonModel["BaseApiResponse"] & {
    data: {
      docs: TStudentModel["Doc"][];
      meta: TCommonModel["PaginatedMetaResponse"];
    };
  };

  GetStudentResponse: TCommonModel["BaseApiResponse"] & {
    data: TStudentModel["Doc"];
  };
};
