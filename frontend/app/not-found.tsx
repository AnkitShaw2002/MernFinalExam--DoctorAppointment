import Link from "next/link";
import { ArrowLeft, HeartPulse } from "lucide-react";
import { Button } from "@/components/ui/button";
import ThemeToggle from "@/component/common/shared/ThemeToggle";

export default function NotFound() {
  return (
    <main className="relative grid min-h-[75vh] place-items-center px-5 py-16 text-center">
      <div className="absolute right-5 top-5">
        <ThemeToggle />
      </div>
      <div className="max-w-lg">
        <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <HeartPulse className="size-7" />
        </span>
        <p className="mt-7 text-sm font-semibold uppercase tracking-widest text-primary">
          404 · Page not found
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">
          This page isn’t here.
        </h1>
        <p className="mt-4 text-muted-foreground">
          The page may have moved, or the link may be out of date. Let’s get you
          back to the care you need.
        </p>
        <Button asChild className="mt-7">
          <Link href="/">
            <ArrowLeft className="mr-2 size-4" />
            Return home
          </Link>
        </Button>
      </div>
    </main>
  );
}
