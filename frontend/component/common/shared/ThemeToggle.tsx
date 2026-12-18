"use client";

import { memo } from "react";
import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";

function ThemeToggle() {
  return (
    <AnimatedThemeToggler
      aria-label="Toggle color theme"
      className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm transition hover:bg-muted [&_svg]:size-4"
    />
  );
}

export default memo(ThemeToggle);
