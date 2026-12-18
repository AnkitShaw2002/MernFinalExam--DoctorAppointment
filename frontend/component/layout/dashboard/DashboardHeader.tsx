"use client";

import { memo } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/component/common/shared/ThemeToggle";

function DashboardHeader({
  role,
  onMenuClick,
}: {
  role: "admin" | "user";
  onMenuClick: () => void;
}) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur sm:px-8">
      <div className="flex items-center gap-3">
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label="Open menu"
          onClick={onMenuClick}
        >
          <Menu className="size-5" />
        </Button>
        <div>
          <p className="text-sm font-semibold">
            {role === "admin" ? "Admin workspace" : "Patient workspace"}
          </p>
          <p className="hidden text-xs text-muted-foreground sm:block">
            Manage care from one place
          </p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link
          href="/"
          className="hidden text-sm text-muted-foreground hover:text-foreground sm:block"
        >
          Visit website
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}

export default memo(DashboardHeader);
