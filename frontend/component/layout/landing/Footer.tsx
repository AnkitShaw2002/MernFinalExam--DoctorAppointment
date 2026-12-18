import { memo } from "react";
import Link from "next/link";
import { HeartPulse } from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-border bg-card/40">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <HeartPulse className="size-5 text-primary" />
          MediCare
        </Link>
        <p className="text-sm text-muted-foreground">
          Thoughtful care starts with the right connection.
        </p>
        <Link
          href="/doctors"
          className="text-sm font-medium text-primary hover:underline"
        >
          Browse doctors
        </Link>
      </div>
    </footer>
  );
}

export default memo(Footer);
