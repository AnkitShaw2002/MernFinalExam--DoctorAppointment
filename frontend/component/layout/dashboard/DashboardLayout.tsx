"use client";

import { memo, useCallback, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import useCurrentUser from "@/component/common/shared/useCurrentUser";
import DashboardSidebar from "@/component/layout/dashboard/DashboardSidebar";
import DashboardHeader from "@/component/layout/dashboard/DashboardHeader";
import { logoutthunk } from "@/features/redux-toolkit/slice/auth.slice";
import { useAppDispatch } from "@/services/helper/redux";
import type { DashboardLayoutProps } from "@/features/typescript/interface/component.interface";

function DashboardLayout({ children, role }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useCurrentUser();
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeMenu = useCallback(() => setMobileOpen(false), []);
  const openMenu = useCallback(() => setMobileOpen(true), []);
  const logout = useCallback(async () => {
    try {
      await dispatch(logoutthunk()).unwrap();
      toast.success("You have been signed out.");
    } catch (error) {
      toast.error(String(error));
    }
    router.replace("/");
  }, [dispatch, router]);
  return (
    <div className="min-h-screen bg-muted/30">
      <DashboardSidebar
        role={role}
        user={user}
        activePath={pathname}
        mobileOpen={mobileOpen}
        onClose={closeMenu}
        onSignOut={logout}
      />
      <div className="min-h-screen lg:pl-72">
        <DashboardHeader role={role} onMenuClick={openMenu} />
        <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}

export default memo(DashboardLayout);
