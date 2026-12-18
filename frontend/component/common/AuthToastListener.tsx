"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";

export default function AuthToastListener() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const shown = useRef("");

  useEffect(() => {
    const error = params.get("error");
    if (!error || shown.current === error) return;
    shown.current = error;
    if (error === "unauthorized_admin")
      toast.error("Sign in with an admin account to open that page.", {
        id: error,
      });
    if (error === "unauthorized_user")
      toast.error("Sign in with a patient account to open that page.", {
        id: error,
      });
    const next = new URLSearchParams(params.toString());
    next.delete("error");
    router.replace(`${pathname}${next.size ? `?${next}` : ""}`, {
      scroll: false,
    });
  }, [params, pathname, router]);
  return null;
}
