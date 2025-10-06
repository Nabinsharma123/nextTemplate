"use client";
import PageHeader from "@/components/page-header";
import { Routes } from "@/lib/routes";
import { useRouter } from "next/navigation";
import PaymentCreateUpdateForm, {
  CreatePaymentFormSchemaType,
} from "../components/PaymentCreateUpdateForm";
import { useCreatePayment } from "../hooks";

const PaymentCreatePage = () => {
  const router = useRouter();
  const { mutate: createMedia, isPending } = useCreatePayment();

  const onSubmit = (values: CreatePaymentFormSchemaType) => {
    // const formData = new FormData();
    // formData.append("name", values?.name);
    // formData.append("file", values?.image);
    // createMedia(formData, {
    //   onSuccess: () => {
    //     toast.success("Media created successfully");
    //     router.push(Routes.dashboard.media.list);
    //   },
    // });
  };

  return (
    <div className="space-y-4">
      <PageHeader
        title={"Create Media"}
        backButton
        backUrl={Routes.dashboard.payments.list}
      />
      <PaymentCreateUpdateForm isSubmitting={isPending} onSubmit={onSubmit} />
    </div>
  );
};

export default PaymentCreatePage;
