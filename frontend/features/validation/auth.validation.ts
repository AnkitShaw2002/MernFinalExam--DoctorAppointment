import * as yup from "yup";

export const registerSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required")
    .matches(/^[A-Za-z]+(?:\s[A-Za-z]+)*$/, {
      message: "Name can contain only letters and spaces",
      excludeEmptyString: true,
    }),
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Invalid email"),
  password: yup
    .string()
    .trim()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(15, "Password cannot exceed 15 characters")
    .matches(/^(?=.*[A-Za-z])(?=.*\d)(?=.*[@$!%*?&#])[A-Za-z\d@$!%*?&#]+$/, {
      message:
        "Password must contain a letter, a number, and a special character",
      excludeEmptyString: true,
    }),
});

export const loginSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Invalid email"),
  password: yup
    .string()
    .trim()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(15, "Password cannot exceed 15 characters"),
});

export const verifyEmailSchema = yup.object({
  email: yup
    .string()
    .trim()
    .required("Email is required")
    .email("Invalid email"),

  otp: yup
    .string()
    .required("OTP is required")
    .matches(/^\d{4}$/, "OTP must be 4 digits"),
});
