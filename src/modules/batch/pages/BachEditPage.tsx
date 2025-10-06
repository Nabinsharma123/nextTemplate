"use client";
import PageHeader from "@/components/page-header";
import { Routes } from "@/lib/routes";
import { useParams, useRouter } from "next/navigation";

import Loading from "@/components/Loading";
import { toast } from "sonner";
import BatchCreateUpdateForm, {
  CreateBatchFormSchemaType,
} from "../components/BatchCreateUpdateForm";
import { useGetBatch, useUpdateBatch } from "../hooks";

const BatchEditPage = () => {
  const router = useRouter();
  const id = useParams()?.id as string;

  const { data, isFetching } = useGetBatch(id);

  const batchData = data?.data;

  const { mutate: updateBatch, isPending } = useUpdateBatch();

  const onSubmit = (values: CreateBatchFormSchemaType) => {
    updateBatch(
      {
        id,
        payload: values,
      },
      {
        onSuccess: () => {
          toast.success("Batch updated successfully");
          router.push(Routes.dashboard.batch.list);
        },
      }
    );
  };

  if (isFetching) return <Loading />;

  return (
    <div className="space-y-4">
      <PageHeader
        title={"Update Batch"}
        backButton
        backUrl={Routes.dashboard.batch.list}
      />
      <BatchCreateUpdateForm
        initialData={batchData}
        isSubmitting={isPending}
        onSubmit={onSubmit}
      />
    </div>
  );
};

export default BatchEditPage;
