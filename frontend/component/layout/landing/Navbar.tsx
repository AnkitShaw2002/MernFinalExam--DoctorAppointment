"use client";

import { memo, useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { HeartPulse, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import ThemeToggle from "@/component/common/shared/ThemeToggle";
import useCurrentUser from "@/component/common/shared/useCurrentUser";
import { useAppDispatch } from "@/services/helper/redux";
import { logoutthunk } from "@/features/redux-toolkit/slice/auth.slice";

function Navbar() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const user = useCurrentUser();
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);
  const signOut = useCallback(async () => {
    try {
      await dispatch(logoutthunk()).unwrap();
      toast.success("You have been signed out.");
    } catch (error) {
      toast.error(String(error));
    } finally {
      router.push("/");
    }
  }, [dispatch, router]);
  const navigation = (
    <>
      <Link
        onClick={close}
        href="/doctors"
        className="text-muted-foreground hover:text-foreground"
      >
        Find a doctor
      </Link>
      {user ? (
        <>
          <Link
            onClick={close}
            href={
              user.role === "admin" ? "/admin/dashboard" : "/user/dashboard"
            }
            className="text-muted-foreground hover:text-foreground"
          >
            Dashboard
          </Link>
          <Button size="sm" onClick={() => void signOut()}>
            Sign out
          </Button>
        </>
      ) : (
        <>
          <Link
            onClick={close}
            href="/login"
            className="text-muted-foreground hover:text-foreground"
          >
            Sign in
          </Link>
          <Button asChild size="sm">
            <Link onClick={close} href="/register">
              Create account
            </Link>
          </Button>
        </>
      )}
    </>
  );
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold tracking-tight"
        >
          <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <HeartPulse className="size-5" />
          </span>
          <span className="text-lg">
            MediCare<span className="text-primary">.</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm md:flex">
          {navigation}
          <ThemeToggle />
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="grid gap-4 border-t border-border bg-background px-6 py-5 text-sm md:hidden">
          {navigation}
        </nav>
      )}
    </header>
  );
}

export default memo(Navbar);
