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
import { Separator } from "@/components/ui/separator";
import { Spinner } from "@/components/ui/spinner";
import BatchSelectorDrawer from "@/modules/batch/components/BatchSelectorDrawer";
import { numberSchema, stringSchema } from "@/utils/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import z from "zod";
import { AccountType } from "../schema";

type TComponentProps = {
  onSubmit: (values: CreateStudentFormSchemaType) => void;
  isSubmitting: boolean;
};

const createMediaFormSchema = z.object({
  name: stringSchema("Name"),
  email: z.email(),
  password: z
    .string("Password is required")
    .min(8, "Password must be at least 8 characters long"),
  phone: numberSchema("Phone"),
  accountType: z.enum(AccountType),
  batch: z.object(
    {
      id: z.string(),
      name: z.string(),
    },
    { error: "Batch is required" }
  ),
});

export type CreateStudentFormSchemaType = z.infer<typeof createMediaFormSchema>;

const StudentCreateUpdateForm = ({
  onSubmit,
  isSubmitting,
}: TComponentProps) => {
  const form = useForm<CreateStudentFormSchemaType>({
    resolver: zodResolver(createMediaFormSchema),
    defaultValues: {
      name: "",
      accountType: AccountType.FREE,
      email: "",
      password: "",
      phone: "",
    },
  });

  const { handleSubmit, reset } = form;

  const handleReset = () => {
    reset();
  };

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
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter Password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Phone</FormLabel>
                  <FormControl>
                    <Input type="number" placeholder="Enter Phone" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="batch"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Batch</FormLabel>
                  <FormControl>
                    <BatchSelectorDrawer
                      value={
                        field?.value
                          ? [{ id: field?.value?.id, name: field?.value?.name }]
                          : []
                      }
                      onSelect={(value) => {
                        if (value?.length) {
                          field?.onChange({
                            id: value?.[0]?.id,
                            name: value?.[0]?.name,
                          });
                        } else {
                          field?.onChange(null);
                        }
                      }}
                      singleSelect
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="accountType"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Account Type</FormLabel>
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
                          <SelectItem value={AccountType.FREE}>Free</SelectItem>
                          <SelectItem value={AccountType.PREMIUM}>
                            Premium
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
        <Separator />
        <CardFooter className="flex gap-2">
          <Button disabled={isSubmitting} onClick={handleSubmit(onSubmit)}>
            {isSubmitting && <Spinner />}
            Submit
          </Button>
          <Button variant={"outline"} onClick={handleReset}>
            Reset
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};

export default StudentCreateUpdateForm;
