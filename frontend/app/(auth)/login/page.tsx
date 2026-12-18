"use client";

import { memo, useCallback } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, LockKeyhole } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import AuthFrame from "@/component/common/auth/AuthFrame";
import DynamicInput from "@/component/common/auth/DynamicInput";
import { useAppDispatch, useAppSelector } from "@/services/helper/redux";
import { login } from "@/features/redux-toolkit/slice/auth.slice";
import type { LoginType } from "@/features/typescript/type/auth.type";
import { loginSchema } from "@/features/validation/auth.validation";
import { loginInputData } from "@/services/json/auth.input";

function LoginPage() {
  const { loading } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = useForm<LoginType>({
    resolver: yupResolver(loginSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: { email: "", password: "" },
  });
  const onSubmit = useCallback(
    async (values: LoginType) => {
      try {
        const response = await dispatch(login({ data: values })).unwrap();
        const user = response.data;
        toast.success(response.message);
        router.push(
          user.role === "admin" ? "/admin/dashboard" : "/user/dashboard",
        );
        reset({ email: "", password: "" });
      } catch (error) {
        toast.error(String(error));
      }
    },
    [dispatch, reset, router],
  );

  return (
    <AuthFrame
      eyebrow="WELCOME BACK"
      title="Sign in to MediCare"
      description="Access your appointments and continue your care journey."
    >
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-xl">Welcome back</CardTitle>
          <CardDescription>
            Sign in to manage your appointments and take control of your health.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <form
            method="post"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-5"
          >
            {loginInputData.map((input) => (
              <DynamicInput<LoginType>
                key={input.name}
                {...input}
                Icon={input.name === "email" ? Mail : LockKeyhole}
                register={register}
                loading={loading.login}
                error={errors[input.name]?.message}
              />
            ))}
            <Button
              type="submit"
              size="lg"
              className="mt-1 w-full"
              disabled={loading.login}
            >
              {loading.login ? (
                <>
                  <Spinner />
                  Signing in…
                </>
              ) : (
                "Sign in"
              )}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            New to MediCare?{" "}
            <Link
              href="/register"
              className="font-semibold text-primary hover:underline"
            >
              Create an account
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthFrame>
  );
}

export default memo(LoginPage);
