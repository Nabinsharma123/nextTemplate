import { TCommonModel } from "../core/schema";

export enum PaymentStatus {
  PENDING = "pending",
  COMPLETED = "completed",
}

export type TPaymentModel = {
  Doc: {
    id: string;
    amount: number;
    status: PaymentStatus;
    student: {
      id: string;
      user: {
        id: string;
        name: string;
      };
    };
  };

  CreatePaymentPayload: {
    amount: number;
    status: PaymentStatus;
    studentId: string;
  };

  GetAllPaymentsResponse: TCommonModel["BaseApiResponse"] & {
    data: {
      docs: TPaymentModel["Doc"][];
      meta: TCommonModel["PaginatedMetaResponse"];
    };
  };
};
