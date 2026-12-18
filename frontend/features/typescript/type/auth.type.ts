export type UserRole = "user" | "admin";

export type LoginType = {
  email: string;
  password: string;
};

export type RegisterType = {
  name: string;
  email: string;
  password: string;
};

export type RegisterResult = {
  id: string;
  name: string;
  email: string;
  isEmailVerified: boolean;
  emailSent: boolean;
};

export type VerifyEmailType = {
  email: string;
  otp: string;
};
