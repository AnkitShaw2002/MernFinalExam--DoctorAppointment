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
  emailSent: boolean;
  verificationCode?: string;
};

export type VerifyEmailType = {
  email: string;
  otp: string;
};
