import { TCommonModel } from "../core/schema";

export enum UserRole {
  ADMIN = "admin",
  STUDENT = "student",
}

export enum AccountType {
  FREE = "free",
  PREMIUM = "premium",
}

export type TAuthModel = {
  TRegister: {
    name: string;
    email: string;
    phone: string;
    password: string;
  };

  TLogin: {
    email: string;
    password: string;
  };

  TProfileResponse: {
    name: string;
    id: string;
    email: string;
    role: UserRole.ADMIN;
  };

  TGetLoggedInResponse: TCommonModel["BaseApiResponse"] & {
    data: {
      accessToken: string;
      profileDetails: TAuthModel["TProfileResponse"];
    };
  };

  TGetProfileDetailsResponse: TCommonModel["BaseApiResponse"] & {
    data: TAuthModel["TProfileResponse"];
  };
};
