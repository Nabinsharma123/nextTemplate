"use client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";
import { numberSchema } from "@/utils/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { PaymentStatus } from "../schema";

type TComponentProps = {
  onSubmit: (values: CreatePaymentFormSchemaType) => void;
  isSubmitting: boolean;
};

const createPaymentFormSchema = z.object({
  amount: numberSchema("Amount"),
  status: z.enum(PaymentStatus),
});

export type CreatePaymentFormSchemaType = z.infer<
  typeof createPaymentFormSchema
>;

const PaymentCreateUpdateForm = ({
  onSubmit,
  isSubmitting,
}: TComponentProps) => {
  const form = useForm<CreatePaymentFormSchemaType>({
    resolver: zodResolver(createPaymentFormSchema),
    defaultValues: {
      amount: "",
      status: PaymentStatus.PENDING,
    },
  });

  const { handleSubmit } = form;
  return (
    <div>
      <Card>
        <CardContent className="space-y-4 max-w-[500px]">
          <Form {...form}>
            <FormField
              control={form.control}
              name="amount"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Amount</FormLabel>
                  <FormControl>
                    <Input type="number" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="status"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Status</FormLabel>
                  <FormControl>
                    <Select
                      value={field.value}
                      onValueChange={(value) => field?.onChange(value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectItem value={PaymentStatus.COMPLETED}>
                            Completed
                          </SelectItem>
                          <SelectItem value={PaymentStatus.PENDING}>
                            Pending
                          </SelectItem>
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </Form>
        </CardContent>
        <CardFooter>
          <Button disabled={isSubmitting} onClick={handleSubmit(onSubmit)}>
            {isSubmitting && <Spinner />}
            Submit
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default PaymentCreateUpdateForm;
