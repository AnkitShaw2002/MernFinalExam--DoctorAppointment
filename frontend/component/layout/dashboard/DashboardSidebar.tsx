"use client";

import { memo } from "react";
import Link from "next/link";
import { CalendarDays, HeartPulse, LogOut, Stethoscope, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import type {
  DashboardNavItem,
  DashboardSidebarProps,
} from "@/features/typescript/interface/component.interface";

function DashboardSidebar({
  role,
  user,
  activePath,
  mobileOpen,
  onClose,
  onSignOut,
}: DashboardSidebarProps) {
  const items: DashboardNavItem[] =
    role === "admin"
      ? [
          { href: "/admin/dashboard", label: "Overview", Icon: HeartPulse },
          {
            href: "/admin/doctor-management",
            label: "Doctors",
            Icon: Stethoscope,
          },
          {
            href: "/admin/all-appointment",
            label: "Appointments",
            Icon: CalendarDays,
          },
        ]
      : [
          { href: "/user/dashboard", label: "Overview", Icon: HeartPulse },
          {
            href: "/user/my-appointment",
            label: "My appointments",
            Icon: CalendarDays,
          },
          { href: "/doctors", label: "Find a doctor", Icon: Stethoscope },
        ];
  return (
    <>
      {mobileOpen && (
        <button
          aria-label="Close menu"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-card px-5 py-6 transition-transform lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}`}
      >
        <div className="flex items-center justify-between px-2">
          <Link href="/" className="flex items-center gap-3 font-semibold">
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <HeartPulse className="size-5" />
            </span>
            <span>
              <span className="block text-lg">MediCare</span>
              <span className="block text-xs font-normal text-muted-foreground">
                Care, made simpler
              </span>
            </span>
          </Link>
          <button
            aria-label="Close menu"
            onClick={onClose}
            className="rounded p-2 text-muted-foreground lg:hidden"
          >
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-10 px-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          {role === "admin" ? "Administration" : "Workspace"}
        </div>
        <nav className="mt-3 grid gap-1">
          {items.map(({ href, label, Icon }) => (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${activePath === href ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-muted hover:text-foreground"}`}
            >
              <Icon className="size-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="mt-auto border-t border-border pt-4">
          <div className="mb-3 px-3">
            <p className="truncate text-sm font-medium">
              {user?.name || (role === "admin" ? "Administrator" : "Patient")}
            </p>
            <p className="truncate text-xs text-muted-foreground">
              {user?.email || role}
            </p>
          </div>
          <Button
            variant="outline"
            className="w-full justify-start gap-2"
            onClick={onSignOut}
          >
            <LogOut className="size-4" />
            Sign out
          </Button>
        </div>
      </aside>
    </>
  );
}

export default memo(DashboardSidebar);
