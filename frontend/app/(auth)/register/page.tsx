"use client";

import { memo, useCallback } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm, type FieldErrors } from "react-hook-form";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { UserRound, Mail, LockKeyhole } from "lucide-react";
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
import { registerThunk } from "@/features/redux-toolkit/slice/auth.slice";
import type { RegisterType } from "@/features/typescript/type/auth.type";
import { registerSchema } from "@/features/validation/auth.validation";
import { registerInputData } from "@/services/json/auth.input";

function RegisterPage() {
  const { loading } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const router = useRouter();
  const {
    handleSubmit,
    register,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterType>({
    resolver: yupResolver(registerSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: { name: "", email: "", password: "" },
  });
  const onSubmit = useCallback(
    async (values: RegisterType) => {
      try {
        const response = await dispatch(
          registerThunk({ data: values }),
        ).unwrap();
        sessionStorage.setItem("medicare-pending-email", values.email);
        if (response.data.verificationCode) {
          sessionStorage.setItem(
            "medicare-development-otp",
            response.data.verificationCode,
          );
          toast.warning(response.message);
        } else {
          sessionStorage.removeItem("medicare-development-otp");
          toast.success(response.message);
        }
        reset({ name: "", email: "", password: "" });
        router.push("/verify-email");
      } catch (error) {
        const message =
          typeof error === "string"
            ? error
            : error instanceof Error
              ? error.message
              : "Could not create your account. Please try again.";
        toast.error(message, { id: "register-request-error" });
      }
    },
    [dispatch, reset, router],
  );
  const onInvalid = useCallback((formErrors: FieldErrors<RegisterType>) => {
    const firstError = Object.values(formErrors).find(
      (fieldError) => fieldError?.message,
    );

    if (firstError?.message) {
      toast.error(String(firstError.message), { id: "register-validation" });
    }
  }, []);
  const iconFor = (name: keyof RegisterType) =>
    name === "name" ? UserRound : name === "email" ? Mail : LockKeyhole;

  return (
    <AuthFrame
      eyebrow="GET STARTED"
      title="Create your account"
      description="A few details are all you need to start managing your appointments."
    >
      <Card className="border-0 bg-transparent shadow-none">
        <CardHeader className="px-0 pt-0">
          <CardTitle className="text-xl">Create an account</CardTitle>
          <CardDescription>
            We’ll send a code to verify your email address.
          </CardDescription>
        </CardHeader>
        <CardContent className="px-0 pb-0">
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            className="grid gap-5"
          >
            {registerInputData.map((input) => (
              <DynamicInput<RegisterType>
                key={input.name}
                {...input}
                Icon={iconFor(input.name)}
                register={register}
                loading={loading.register}
                error={errors[input.name]?.message}
              />
            ))}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading.register || isSubmitting}
            >
              {loading.register ? (
                <>
                  <Spinner />
                  Creating account…
                </>
              ) : (
                "Create account"
              )}
            </Button>
          </form>
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already registered?{" "}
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

export default memo(RegisterPage);
