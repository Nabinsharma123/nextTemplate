export const Routes = {
  default: "/",
  login: "/login",
  dashboard: {
    default: "/dashboard",
    payments: {
      list: "/dashboard/payments/list",
      create: "/dashboard/payments/create",
    },
    student: {
      list: "/dashboard/student/list",
      create: "/dashboard/student/create",
    },
    batch: {
      list: "/dashboard/batch/list",
      create: "/dashboard/batch/create",
      edit: (id: string) => `/dashboard/batch/edit/${id}`,
    },
    classes: "/dashboard/classes",
    media: {
      list: "/dashboard/media/list",
      create: "/dashboard/media/create",
    },
  },
};
