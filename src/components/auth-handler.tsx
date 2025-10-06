"use client";

import { Routes } from "@/lib/routes";
import { useGetAdminProfile } from "@/modules/auth/hooks";
import { TAuthModel } from "@/modules/auth/schema";
import { useRouter } from "next/navigation";
import { createContext, useContext, useEffect, useState } from "react";

type TAuthContext = {
  loggedInUser: TAuthModel["TProfileResponse"];
  setLoggedInUser: (user: TAuthModel["TProfileResponse"]) => void;

  token: string;
  setToken: (token: string) => void;
};

const AuthContext = createContext<TAuthContext>({
  loggedInUser: {} as TAuthModel["TProfileResponse"],
  setLoggedInUser: () => {},
  token: "",
  setToken: () => {},
});

export const useAuth = () => {
  const context = useContext(AuthContext);
  return context;
};

export const AuthHandler = ({ children }: { children: React.ReactNode }) => {
  const { data, isFetching } = useGetAdminProfile();

  // const adminProfile = data?.data;
  const router = useRouter();

  const [authState, setAuthState] = useState<"loading" | "fetched">("loading");

  // const pathname = usePathname()

  const [loggedInUser, setLoggedInUser] =
    useState<TAuthContext["loggedInUser"]>();

  useEffect(() => {
    if (isFetching) return;
    setLoggedInUser(data?.data);
    setAuthState("fetched");
  }, [data?.data, isFetching]);

  const [token, setToken] = useState("");

  useEffect(() => {
    if (authState === "loading") return;
    const pathname = window?.location?.pathname;

    if (loggedInUser) {
      if (pathname === Routes.login) {
        router.push(Routes.dashboard.student.list);
      }
    } else {
      if (pathname !== Routes.login) {
        router.push(Routes.login);
      }
    }
  }, [loggedInUser, authState, router]);

  return isFetching ? (
    <div className="flex h-full w-full text-2xl  items-center justify-center">
      <div className="flex gap-2">Loading...</div>
    </div>
  ) : (
    <AuthContext
      value={{
        loggedInUser: loggedInUser as TAuthModel["TProfileResponse"],
        setLoggedInUser,
        token,
        setToken,
      }}
    >
      {children}
    </AuthContext>
  );
};
