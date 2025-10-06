const endpoints = {
  auth: {
    login: "auth/admin/login",
    logout: "/admins/logout",
    getProfileDetails: "auth/admin/me",
  },
  payments: {
    getAll: "admin/payment/getAll",
    create: "admin/payment",
  },
  media: {
    getAll: "admin/media/getAll",
    create: "admin/media",
    delete: (id: string) => `admin/media/${id}`,
  },
  student: {
    getAll: "admin/student/getAll",
    create: "admin/student",
    delete: (id: string) => `admin/student/${id}`,
  },
  batch: {
    get: (id: string) => `admin/batch/${id}`,
    getAll: "admin/batch/getAll",
    create: "admin/batch",
    delete: (id: string) => `admin/batch/${id}`,
    update: (id: string) => `admin/batch/${id}`,
  },

  blogs: {
    getAll: "/blogs",
  },
};

export default endpoints;
