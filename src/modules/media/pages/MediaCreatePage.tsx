"use client";
import PageHeader from "@/components/page-header";
import { Routes } from "@/lib/routes";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import MediaCreateUpdateForm, {
  CreateMediaFormSchemaType,
} from "../components/MediaCreateUpdateForm";
import { useCreateMedia } from "../hooks";

const MediaCreatePage = () => {
  const router = useRouter();
  const { mutate: createMedia, isPending } = useCreateMedia();

  const onSubmit = (values: CreateMediaFormSchemaType) => {
    const formData = new FormData();

    formData.append("name", values?.name);
    formData.append("file", values?.image);

    createMedia(formData, {
      onSuccess: () => {
        toast.success("Media created successfully");
        router.push(Routes.dashboard.media.list);
      },
    });
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title={"Create Media"}
        backButton
        backUrl={Routes.dashboard.media.list}
      />
      <MediaCreateUpdateForm isSubmitting={isPending} onSubmit={onSubmit} />
    </div>
  );
};

export default MediaCreatePage;
