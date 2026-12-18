import type { UserRole } from "@/features/typescript/type/auth.type";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface AuthResponse<T = AuthUser> {
  success: boolean;
  message: string;
  data: T;
}
