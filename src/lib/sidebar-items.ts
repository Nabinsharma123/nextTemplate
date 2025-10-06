import { Routes } from "./routes";

export type TSidebarItems = {
  title: string;
  url: string;
  icon: string;
};

export const sidebarItems: TSidebarItems[] = [
  {
    title: "Student",
    url: Routes.dashboard.student.list,
    icon: "lucide:user-round",
  },
  {
    title: "Batch",
    url: Routes.dashboard.batch.list,
    icon: "lucide:layout-dashboard",
  },
  {
    title: "Payments",
    url: Routes.dashboard.payments.list,
    icon: "lucide:dollar-sign",
  },
  {
    title: "Media",
    url: Routes.dashboard.media.list,
    icon: "lucide:file-image",
  },
];
