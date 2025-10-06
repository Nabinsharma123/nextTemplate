import axios, { AxiosError } from "axios";
import Cookies from "js-cookie";
import { toast } from "sonner";
import endpoints from "./endpoints";
import { Routes } from "./routes";

export const baseUrl = process.env.NEXT_PUBLIC_API_URL;

export const axiosInstance = axios.create({
  baseURL: baseUrl,
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    const token = Cookies.get("accessToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (res) => res,
  (error: AxiosError<{ message: string }>) => {
    const { response } = error;

    if (response?.status === 401) {
      Cookies.remove("accessToken");

      if (window?.location?.pathname === Routes.login) {
        if (response?.config?.url === endpoints.auth.getProfileDetails) {
          return Promise.reject();
        }
      } else {
        window.location.href = Routes.login;
      }
    }

    const message =
      response?.data?.message || "There was an error with the request";

    toast.error(message);
    return Promise.reject();
  }
);
