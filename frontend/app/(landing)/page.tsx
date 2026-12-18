"use client";

import { memo } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarCheck,
  HeartPulse,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import BenefitCard from "@/component/layout/landing/BenefitCard";

const benefits = [
  {
    icon: Stethoscope,
    title: "Find your specialist",
    body: "Browse trusted doctors by name and area of care.",
  },
  {
    icon: CalendarCheck,
    title: "Book with confidence",
    body: "Choose an open appointment slot in a few simple steps.",
  },
  {
    icon: ShieldCheck,
    title: "Your care, organized",
    body: "Keep upcoming and past visits together in one place.",
  },
];

function HomePageContent() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute -right-36 -top-40 -z-10 size-[34rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 py-20 sm:px-8 md:grid-cols-[1.05fr_.95fr] md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3.5 py-1.5 text-xs font-medium text-primary">
              <HeartPulse className="size-3.5" />A calmer way to manage your
              care
            </div>
            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
              Good health starts with{" "}
              <span className="text-primary">the right care.</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground">
              Find experienced doctors, book a time that works for you, and keep
              every appointment close at hand.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Button size="lg" asChild>
                <Link href="/doctors">
                  Explore doctors <ArrowRight className="ml-2 size-4" />
                </Link>
              </Button>
            </div>
            <div className="mt-10 flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex -space-x-2">
                {["A", "M", "J"].map((initial, index) => (
                  <span
                    key={initial}
                    className={`flex size-9 items-center justify-center rounded-full border-2 border-background text-xs font-semibold ${index === 0 ? "bg-emerald-100 text-emerald-800" : index === 1 ? "bg-sky-100 text-sky-800" : "bg-amber-100 text-amber-800"}`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <span>
                <strong className="text-foreground">Simple and personal</strong>
                <br />
                Care that fits your schedule
              </span>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-6 rounded-[2.5rem] bg-gradient-to-br from-primary/15 via-transparent to-emerald-400/10 blur-2xl" />
            <Card className="relative overflow-hidden rounded-[2rem] border-border/70 shadow-2xl shadow-primary/10">
              <div className="bg-gradient-to-br from-teal-700 to-emerald-600 p-8 text-white sm:p-10">
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-white/15 p-3">
                    <HeartPulse className="size-7" />
                  </div>
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs">
                    Your health, in focus
                  </span>
                </div>
                <p className="mt-16 text-sm text-emerald-50">
                  A little more peace of mind
                </p>
                <h2 className="mt-2 max-w-sm text-3xl font-semibold leading-tight">
                  Your next appointment is just a few clicks away.
                </h2>
                <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur">
                  <span className="flex size-11 items-center justify-center rounded-xl bg-white text-emerald-700">
                    <CalendarCheck className="size-5" />
                  </span>
                  <span>
                    <strong className="block text-sm">
                      Easy appointment booking
                    </strong>
                    <small className="text-emerald-50">
                      Choose a time that suits you
                    </small>
                  </span>
                </div>
              </div>
              <CardContent className="grid grid-cols-3 divide-x p-5 text-center">
                <div>
                  <strong className="block text-xl">Anytime</strong>
                  <span className="text-xs text-muted-foreground">
                    Browse care
                  </span>
                </div>
                <div>
                  <strong className="block text-xl">Your pace</strong>
                  <span className="text-xs text-muted-foreground">
                    Pick a slot
                  </span>
                </div>
                <div>
                  <strong className="block text-xl">One place</strong>
                  <span className="text-xs text-muted-foreground">
                    Manage visits
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
      <section className="border-y border-border bg-muted/35">
        <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 md:py-20">
          <div className="max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-primary">
              Designed around you
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Less time arranging care. More time feeling better.
            </h2>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {benefits.map((benefit, index) => (
              <BenefitCard key={benefit.title} {...benefit} index={index} />
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-5 rounded-2xl bg-primary p-6 text-primary-foreground sm:p-8">
            <div>
              <h3 className="text-xl font-semibold">
                Ready to find the right doctor?
              </h3>
              <p className="mt-1 text-sm text-primary-foreground/75">
                Explore available specialists and appointment times.
              </p>
            </div>
            <Button variant="secondary" asChild>
              <Link href="/doctors">
                Browse doctors <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

export default memo(HomePageContent);
