"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { useAuth } from "@/components/auth-handler";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { useLogin } from "@/modules/auth/hooks";
import { Icon } from "@iconify-icon/react/dist/iconify.mjs";
import Cookies from "js-cookie";
import { toast } from "sonner";

const formSchema = z.object({
  email: z.email("Invalid email address").min(1, "Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export default function Page() {
  const { mutate: loginStudent, isPending } = useLogin();
  const { setToken, setLoggedInUser } = useAuth();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    loginStudent(
      {
        email: values.email,
        password: values.password,
      },
      {
        onSuccess: (res) => {
          toast.success("Student logged in successfully!");

          Cookies.set("accessToken", res?.data?.accessToken, { expires: 1 });

          setToken(res?.data?.accessToken);

          setLoggedInUser(res?.data?.profileDetails);
        },
      }
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center px-4">
      <Card className="w-sm">
        <CardHeader>
          <CardTitle className="text-2xl">Login Admin</CardTitle>
          <CardDescription>
            Login account by filling out the form below.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid gap-4">
                {/* Email Field */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel htmlFor="email">Email</FormLabel>
                      <FormControl>
                        <Input
                          id="email"
                          placeholder="johndoe@mail.com"
                          type="email"
                          autoComplete="email"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                {/* Password Field */}
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem className="grid gap-2">
                      <FormLabel htmlFor="password">Password</FormLabel>
                      <FormControl>
                        <PasswordInput
                          id="password"
                          placeholder="******"
                          autoComplete="new-password"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button disabled={isPending} type="submit" className="w-full">
                  {isPending && (
                    <div className="flex items-center">
                      <Icon
                        icon="lucide:loader-circle"
                        className="animate-spin text-xl h-fit"
                      />
                    </div>
                  )}
                  Login
                </Button>
              </div>
            </form>
          </Form>
          {/* <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{" "}
            <Link href={Routes.student.register} className="underline">
              Register
            </Link>
          </div> */}
        </CardContent>
      </Card>
    </div>
  );
}
