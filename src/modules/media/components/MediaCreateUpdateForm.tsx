"use client";
import { Button, buttonVariants } from "@/components/ui/button";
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
import { Label } from "@/components/ui/label";
import { Spinner } from "@/components/ui/spinner";
import {
  ACCEPTED_IMAGE_MIME_TYPE,
  fileSchema,
  stringSchema,
} from "@/utils/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Icon } from "@iconify-icon/react/dist/iconify.mjs";
import Image from "next/image";
import { useForm } from "react-hook-form";
import z from "zod";

type TComponentProps = {
  onSubmit: (values: CreateMediaFormSchemaType) => void;
  isSubmitting: boolean;
};

const createMediaFormSchema = z.object({
  name: stringSchema("Name"),
  image: fileSchema("File"),
});

export type CreateMediaFormSchemaType = z.infer<typeof createMediaFormSchema>;

const MediaCreateUpdateForm = ({ onSubmit, isSubmitting }: TComponentProps) => {
  const form = useForm<CreateMediaFormSchemaType>({
    resolver: zodResolver(createMediaFormSchema),
    defaultValues: {
      name: "",
    },
  });

  const { setValue, handleSubmit } = form;
  return (
    <div>
      <Card>
        <CardContent className="space-y-4 max-w-[500px]">
          <Form {...form}>
            <FormField
              control={form.control}
              name="image"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>File</FormLabel>
                  <FormControl>
                    <div className="space-y-4">
                      {field?.value && (
                        <div>
                          {ACCEPTED_IMAGE_MIME_TYPE.includes(
                            field?.value?.type
                          ) ? (
                            <Image
                              src={URL.createObjectURL(field?.value)}
                              width={200}
                              height={200}
                              alt="image"
                            />
                          ) : (
                            <div className="flex gap-2 items-center">
                              <Icon icon={"lucide:file"} className="text-2xl" />
                              <p>{field?.value?.name}</p>
                            </div>
                          )}
                        </div>
                      )}

                      <div>
                        <Label
                          className={buttonVariants({ variant: "default" })}
                          htmlFor="file"
                        >
                          <Icon icon={"lucide:upload"} />
                          Upload
                        </Label>
                        <input
                          id="file"
                          className="w-1 h-1 opacity-0"
                          type="file"
                          onChange={(e) => {
                            const file = e.target.files;

                            if (file?.length) {
                              field?.onChange(file[0]);
                              setValue("name", file[0]?.name);
                            }
                          }}
                        />
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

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

export default MediaCreateUpdateForm;
