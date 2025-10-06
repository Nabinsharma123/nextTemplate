import { TCommonModel } from "../core/schema";

export type TPaymentsModel = {
  TDoc: {
    id: string;
    amount: number;
    status: string;
  };

  TGetAllPayload: TCommonModel["PaginationPayload"] & {
    where: { studentId: string };
  };

  GetAllPaymentsResponse: TCommonModel["TPaginatedResponse"] & {
    docs: TPaymentsModel["TDoc"][];
  };
};
