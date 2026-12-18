import type { ComponentPropsWithoutRef, ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import type { FieldValues, Path, UseFormRegister } from "react-hook-form";
import type { AuthUser } from "@/features/typescript/interface/auth.interface";
import type { AppointmentSlot } from "@/features/typescript/type/appointment.type";
import type { UserRole } from "@/features/typescript/type/auth.type";
import type { Doctor } from "@/features/typescript/interface/api.interface";

export interface PaginationProps {
  pageCount: number;
  currentPage: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export interface SkeletonProps {
  className?: string;
}

export interface TableSkeletonProps {
  rows?: number;
  columns?: number;
}

export interface PageSkeletonProps extends TableSkeletonProps {
  title?: boolean;
  cards?: number;
}

export interface AuthFrameProps {
  children: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
}

export interface DynamicInputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  register: UseFormRegister<T>;
  error?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  loading?: boolean;
  autoComplete?: string;
  minLength?: number;
  inputMode?:
    | "text"
    | "numeric"
    | "decimal"
    | "email"
    | "tel"
    | "search"
    | "url"
    | "none";
  Icon?: LucideIcon;
}

export interface DashboardLayoutProps {
  children: ReactNode;
  role: UserRole;
}

export interface DashboardNavItem {
  href: string;
  label: string;
  Icon: LucideIcon;
}

export interface DashboardSidebarProps {
  role: UserRole;
  user: AuthUser | null;
  activePath: string;
  mobileOpen: boolean;
  onClose: () => void;
  onSignOut: () => void;
}

export interface BenefitCardProps {
  icon: LucideIcon;
  title: string;
  body: string;
  index: number;
}

export interface DoctorCardProps {
  doctor: Doctor;
  onBook: (doctorId: string) => void;
}

export interface SlotSelectorProps {
  slots: AppointmentSlot[];
  selected: AppointmentSlot | null;
  onSelect: (slot: AppointmentSlot) => void;
}

export interface AnimatedThemeTogglerProps
  extends ComponentPropsWithoutRef<"button"> {
  duration?: number;
  variant?: import("@/features/typescript/type/theme.type").TransitionVariant;
  fromCenter?: boolean;
  theme?: "light" | "dark";
  onThemeChange?: (theme: "light" | "dark") => void;
}
