import { memo } from "react";
import Link from "next/link";
import { HeartPulse, ShieldCheck } from "lucide-react";
import ThemeToggle from "@/component/common/shared/ThemeToggle";
import type { AuthFrameProps } from "@/features/typescript/interface/component.interface";

function AuthFrame({ children, eyebrow, title, description }: AuthFrameProps) {
  return (
    <main className="relative flex min-h-[calc(100vh-1px)] items-center justify-center overflow-hidden bg-muted/30 px-4 py-12">
      <div className="absolute right-4 top-4 z-10">
        <ThemeToggle />
      </div>
      <div className="absolute -left-32 top-0 size-96 rounded-full bg-primary/10 blur-3xl" />
      <div className="absolute -right-28 bottom-0 size-96 rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="relative grid w-full max-w-5xl overflow-hidden rounded-[2rem] border border-border bg-card shadow-xl md:grid-cols-[.9fr_1.1fr]">
        <section className="hidden flex-col justify-between bg-primary p-10 text-primary-foreground md:flex">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <HeartPulse className="size-5" />
            MediCare
          </Link>
          <div>
            <ShieldCheck className="mb-5 size-9 opacity-80" />
            <h2 className="text-3xl font-semibold leading-tight">
              Thoughtful care, all in one place.
            </h2>
            <p className="mt-4 text-sm leading-6 text-primary-foreground/75">
              Find the right specialist and take the next step in your care
              journey.
            </p>
          </div>
          <p className="text-xs text-primary-foreground/65">
            Care that fits real life.
          </p>
        </section>
        <section className="p-6 sm:p-10 md:p-12">
          <Link
            href="/"
            className="mb-8 flex items-center gap-2 font-semibold md:hidden"
          >
            <HeartPulse className="size-5 text-primary" />
            MediCare
          </Link>
          <p className="text-sm font-semibold text-primary">{eyebrow}</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight">
            {title}
          </h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {description}
          </p>
          <div className="mt-8">{children}</div>
        </section>
      </div>
    </main>
  );
}

export default memo(AuthFrame);
