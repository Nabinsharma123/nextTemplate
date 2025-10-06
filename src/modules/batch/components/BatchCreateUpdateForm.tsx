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
import { Spinner } from "@/components/ui/spinner";
import { stringSchema } from "@/utils/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { TBatchModel } from "../schema";

type TComponentProps = {
  onSubmit: (values: CreateBatchFormSchemaType) => void;
  initialData?: TBatchModel["Doc"];
  isSubmitting: boolean;
};

const createMediaFormSchema = z.object({
  name: stringSchema("Name"),
});

export type CreateBatchFormSchemaType = z.infer<typeof createMediaFormSchema>;

const BatchCreateUpdateForm = ({
  onSubmit,
  isSubmitting,
  initialData,
}: TComponentProps) => {
  const form = useForm<CreateBatchFormSchemaType>({
    resolver: zodResolver(createMediaFormSchema),
    defaultValues: {
      name: "",
      ...initialData,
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
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Name" {...field} />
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

export default BatchCreateUpdateForm;
