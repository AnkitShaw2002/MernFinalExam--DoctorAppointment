export const loginInputData = [
  {
    name: "email" as const,
    label: "Email address",
    placeholder: "you@example.com",
    type: "email" as const,
    required: true,
    autoComplete: "email",
  },
  {
    name: "password" as const,
    label: "Password",
    placeholder: "Enter your password",
    type: "password" as const,
    required: true,
    autoComplete: "current-password",
  },
];

export const registerInputData = [
  {
    name: "name" as const,
    label: "Full name",
    placeholder: "Your name",
    type: "text" as const,
    required: true,
    autoComplete: "name",
  },
  {
    name: "email" as const,
    label: "Email address",
    placeholder: "you@example.com",
    type: "email" as const,
    required: true,
    autoComplete: "email",
  },
  {
    name: "password" as const,
    label: "Password",
    placeholder: "At least 6 characters",
    type: "password" as const,
    required: true,
    autoComplete: "new-password",
  },
];
