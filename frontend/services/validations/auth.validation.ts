import * as yup from "yup";

export const loginSchema: yup.ObjectSchema<{
  email: string;
  password: string;
}> = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address.")
    .required("Email is required."),
  password: yup.string().required("Password is required."),
});

export const registerSchema: yup.ObjectSchema<{
  name: string;
  email: string;
  password: string;
}> = yup.object({
  name: yup.string().trim().required("Name is required."),
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address.")
    .required("Email is required."),
  password: yup
    .string()
    .min(6, "Use at least 6 characters.")
    .max(15, "Use 15 characters or fewer.")
    .required("Password is required."),
});

export const verifyEmailSchema: yup.ObjectSchema<{
  email: string;
  otp: string;
}> = yup.object({
  email: yup
    .string()
    .trim()
    .email("Enter a valid email address.")
    .required("Email is required."),
  otp: yup
    .string()
    .matches(/^\d{4}$/, "Enter the 4 digit code.")
    .required("Code is required."),
});
