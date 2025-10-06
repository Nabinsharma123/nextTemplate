"use client";
import PageHeader from "@/components/page-header";
import { Routes } from "@/lib/routes";
import { useRouter } from "next/navigation";

import { toast } from "sonner";
import BatchCreateUpdateForm, {
  CreateBatchFormSchemaType,
} from "../components/BatchCreateUpdateForm";
import { useCreateBatch } from "../hooks";

const BatchCreatePage = () => {
  const router = useRouter();
  const { mutate: createBatch, isPending } = useCreateBatch();

  const onSubmit = (values: CreateBatchFormSchemaType) => {
    createBatch(values, {
      onSuccess: () => {
        toast.success("Batch created successfully");
        router.push(Routes.dashboard.batch.list);
      },
    });
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title={"Create Batch"}
        backButton
        backUrl={Routes.dashboard.batch.list}
      />
      <BatchCreateUpdateForm isSubmitting={isPending} onSubmit={onSubmit} />
    </div>
  );
};

export default BatchCreatePage;
