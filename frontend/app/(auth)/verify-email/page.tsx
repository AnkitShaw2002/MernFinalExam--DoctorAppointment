"use client";

import { memo, useCallback, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Mail, ShieldCheck } from "lucide-react";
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
import { verifyEmail } from "@/features/redux-toolkit/slice/auth.slice";
import type { VerifyEmailType } from "@/features/typescript/type/auth.type";
import { verifyEmailSchema } from "@/features/validation/auth.validation";

function VerifyEmailPage() {
  const { loading } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    handleSubmit,
    register,
    reset,
    setValue,
    formState: { errors },
  } = useForm<VerifyEmailType>({
    resolver: yupResolver(verifyEmailSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: { email: "", otp: "" },
  });
  useEffect(() => {
    const pendingEmail = sessionStorage.getItem("medicare-pending-email");
    const otp = sessionStorage.getItem("medicare-development-otp");
    if (pendingEmail) {
      setValue("email", pendingEmail, { shouldValidate: true });
    }
    if (otp) {
      setValue("otp", otp, { shouldValidate: true });
    }
  }, [setValue]);
  const onSubmit = useCallback(
    async (values: VerifyEmailType) => {
      try {
        const response = await dispatch(verifyEmail({ data: values })).unwrap();
        toast.success(response.message);
        sessionStorage.removeItem("medicare-pending-email");
        sessionStorage.removeItem("medicare-development-otp");
        reset({ email: "", otp: "" });
        router.push("/login");
      } catch (error) {
        toast.error(String(error));
      }
    },
    [dispatch, reset, router],
  );
  return (
    <AuthFrame
      eyebrow="ONE LAST STEP"
      title="Verify your email"
      description="Enter the 4 digit code sent to your email address."
    >
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="flex items-center gap-2 text-xl">
            <ShieldCheck className="size-5 text-primary" />
            Email verification
          </CardTitle>
          <CardDescription>
            Use the latest code you received. Verification codes expire.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            className="grid gap-5"
          >
            <DynamicInput<VerifyEmailType>
              name="email"
              label="Email address"
              type="email"
              autoComplete="email"
              required
              Icon={Mail}
              register={register}
              loading={loading.verifyEmail}
              error={errors.email?.message}
            />
            <DynamicInput<VerifyEmailType>
              name="otp"
              label="Verification code"
              inputMode="numeric"
              placeholder="4 digit code"
              required
              Icon={ShieldCheck}
              register={register}
              loading={loading.verifyEmail}
              error={errors.otp?.message}
            />
            <Button size="lg" className="w-full" disabled={loading.verifyEmail}>
              {loading.verifyEmail ? (
                <>
                  <Spinner />
                  Verifying…
                </>
              ) : (
                "Verify email"
              )}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already verified?{" "}
            <Link
              href="/login"
              className="font-semibold text-primary hover:underline"
            >
              Sign in
            </Link>
          </p>
        </CardContent>
      </Card>
    </AuthFrame>
  );
}

export default memo(VerifyEmailPage);
