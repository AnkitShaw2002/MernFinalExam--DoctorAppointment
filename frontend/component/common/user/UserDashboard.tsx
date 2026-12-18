"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CalendarDays,
  HeartPulse,
  Search,
  Stethoscope,
} from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { apiError, apiGet } from "@/services/api";
import type { Appointment } from "@/features/typescript/interface/api.interface";
import { Skeleton } from "@/component/common/skeleton";

export default function UserDashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    apiGet<Appointment[]>("/my-appointments")
      .then(({ data }) => setAppointments(data || []))
      .catch((error) => toast.error(apiError(error)))
      .finally(() => setLoading(false));
  }, []);
  const upcoming = appointments.filter((item) => item.status === "booked");
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="gap-1.5 rounded-full">
          <HeartPulse className="size-3.5" />
          Patient workspace
        </Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Welcome to your care space.
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Find a specialist and keep your appointments organized.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Card className="rounded-2xl">
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">
                Upcoming appointments
              </p>
              {loading ? (
                <Skeleton className="mt-2 h-8 w-14" />
              ) : (
                <p className="mt-2 text-3xl font-semibold">{upcoming.length}</p>
              )}
            </div>
            <span className="rounded-xl bg-primary/10 p-3 text-primary">
              <CalendarDays className="size-5" />
            </span>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="flex items-center justify-between p-6">
            <div>
              <p className="text-sm text-muted-foreground">All appointments</p>
              {loading ? (
                <Skeleton className="mt-2 h-8 w-14" />
              ) : (
                <p className="mt-2 text-3xl font-semibold">
                  {appointments.length}
                </p>
              )}
            </div>
            <span className="rounded-xl bg-sky-500/10 p-3 text-sky-600">
              <HeartPulse className="size-5" />
            </span>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Stethoscope className="size-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">Find a doctor</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Browse specialists, compare consultation fees, and choose an
              available time.
            </p>
            <Button asChild className="mt-5">
              <Link href="/doctors">
                Explore doctors <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <span className="flex size-11 items-center justify-center rounded-xl bg-amber-500/10 text-amber-700">
              <Search className="size-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">Your appointments</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              View your booking history or cancel a visit if your plans change.
            </p>
            <Button variant="outline" asChild className="mt-5">
              <Link href="/user/my-appointment">
                View appointments <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
