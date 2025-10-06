"use client";
import PageHeader from "@/components/page-header";
import { Routes } from "@/lib/routes";
import { useRouter } from "next/navigation";

import { toast } from "sonner";
import StudentCreateUpdateForm, {
  CreateStudentFormSchemaType,
} from "../components/StudentCreateUpdateForm";
import { useCreateStudent } from "../hooks";

const StudentCreatePage = () => {
  const router = useRouter();
  const { mutate: createStudent, isPending } = useCreateStudent();

  const onSubmit = (values: CreateStudentFormSchemaType) => {
    const formData = new FormData();
    formData.append("name", values?.name);
    formData.append("accountType", values?.accountType);
    formData.append("email", values?.email);
    formData.append("password", values?.password);
    formData.append("batch", values?.batch?.id);
    formData.append("phone", `${values?.phone}`);

    createStudent(formData, {
      onSuccess: () => {
        toast.success("Student created successfully");
        router.push(Routes.dashboard.student.list);
      },
    });
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title={"Create Student"}
        backButton
        backUrl={Routes.dashboard.student.list}
      />
      <StudentCreateUpdateForm isSubmitting={isPending} onSubmit={onSubmit} />
    </div>
  );
};

export default StudentCreatePage;
