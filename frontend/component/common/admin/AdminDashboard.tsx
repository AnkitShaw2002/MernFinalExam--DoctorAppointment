"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Stethoscope, Users } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { apiError, apiGet } from "@/services/api";
import type {
  Appointment,
  Doctor,
} from "@/features/typescript/interface/api.interface";
import { Skeleton } from "@/component/common/skeleton";

export default function AdminDashboardPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    Promise.all([
      apiGet<Appointment[]>("/all-appointments"),
      apiGet<Doctor[]>("/doctors"),
    ])
      .then(([bookingResult, doctorResult]) => {
        setAppointments(bookingResult.data || []);
        setDoctors(doctorResult.data || []);
      })
      .catch((error) => toast.error(apiError(error)))
      .finally(() => setLoading(false));
  }, []);
  const stats = [
    {
      label: "All appointments",
      value: appointments.length,
      Icon: CalendarDays,
    },
    {
      label: "Confirmed visits",
      value: appointments.filter((item) => item.status === "booked").length,
      Icon: Users,
    },
    { label: "Listed doctors", value: doctors.length, Icon: Stethoscope },
  ];
  return (
    <div className="space-y-8">
      <div>
        <Badge variant="secondary" className="rounded-full">
          Administration
        </Badge>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">
          Clinic overview
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          A quick look at your doctors and appointments.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map(({ label, value, Icon }) => (
          <Card key={label} className="rounded-2xl">
            <CardContent className="flex items-center justify-between p-6">
              <div>
                <p className="text-sm text-muted-foreground">{label}</p>
                {loading ? (
                  <Skeleton className="mt-2 h-8 w-14" />
                ) : (
                  <p className="mt-2 text-3xl font-semibold">{value}</p>
                )}
              </div>
              <span className="rounded-xl bg-primary/10 p-3 text-primary">
                <Icon className="size-5" />
              </span>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold">Appointment register</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              View bookings, patient names, visit times, and current status.
            </p>
            <Button asChild className="mt-5">
              <Link href="/admin/all-appointment">
                Review appointments <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
        <Card className="rounded-2xl">
          <CardContent className="p-6">
            <h2 className="text-lg font-semibold">Doctor directory</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Add a specialist and maintain available appointment times.
            </p>
            <Button variant="outline" asChild className="mt-5">
              <Link href="/admin/doctor-management">
                Manage doctors <ArrowRight className="ml-2 size-4" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
