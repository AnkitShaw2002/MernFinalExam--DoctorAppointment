"use client";

import { Suspense } from "react";
import { usePathname } from "next/navigation";
import DashboardLayout from "@/component/layout/dashboard/DashboardLayout";

type ConditionalLayoutProps = {
  children: React.ReactNode;
};

function PathnameLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();

  const dashboardRole =
    pathname === "/admin" || pathname.startsWith("/admin/")
      ? "admin"
      : pathname === "/user" || pathname.startsWith("/user/")
        ? "user"
        : null;

  if (!dashboardRole) {
    return <main className="min-h-screen">{children}</main>;
  }

  return <DashboardLayout role={dashboardRole}>{children}</DashboardLayout>;
}

export default function ConditionalLayout({ children }: ConditionalLayoutProps) {
  return (
    <Suspense fallback={<main className="min-h-screen">{children}</main>}>
      <PathnameLayout>{children}</PathnameLayout>
    </Suspense>
  );
}
