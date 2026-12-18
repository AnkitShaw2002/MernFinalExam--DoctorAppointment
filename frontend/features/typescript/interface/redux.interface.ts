import type { AuthUser } from "@/features/typescript/interface/auth.interface";
import type { Appointment } from "@/features/typescript/interface/api.interface";
import type { Doctor } from "@/features/typescript/interface/api.interface";

export interface AuthState {
  loading: {
    login: boolean;
    register: boolean;
    verifyEmail: boolean;
    logout: boolean;
  };
  error: {
    login: string | null;
    register: string | null;
    logout: string | null;
    verifyEmail: string | null;
  };
  user: AuthUser | null;
  role: AuthUser["role"] | null;
}

export interface DoctorState {
  data: Doctor[];
  selected: Doctor | null;
  loading: {
    get: boolean;
    getById: boolean;
    create: boolean;
  };
  error: {
    get: string | null;
    getById: string | null;
    create: string | null;
  };
}

export interface AppointmentState {
  mine: Appointment[];
  all: Appointment[];
  loading: {
    mine: boolean;
    all: boolean;
    create: boolean;
    cancel: string | null;
  };
  error: {
    mine: string | null;
    all: string | null;
    create: string | null;
  };
}
