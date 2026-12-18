"use client";

import { memo, useCallback, useEffect } from "react";
import Link from "next/link";
import { ArrowRight, CalendarDays, Stethoscope, Users } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/component/common/skeleton";
import { useAppDispatch, useAppSelector } from "@/services/helper/redux";
import { getAllDoctors } from "@/features/redux-toolkit/slice/doctor.slice";
import { getAllAppointments } from "@/features/redux-toolkit/slice/appointment.slice";

const AdminDashboardPage = () => {
  const dispatch = useAppDispatch();
  const appointments = useAppSelector((state) => state.appointment.all);
  const appointmentLoading = useAppSelector(
    (state) => state.appointment.loading.all,
  );
  const doctors = useAppSelector((state) => state.doctor.data);
  const doctorLoading = useAppSelector((state) => state.doctor.loading.get);

  const loadDashboard = useCallback(async () => {
    const results = await Promise.allSettled([
      dispatch(getAllAppointments()).unwrap(),
      dispatch(getAllDoctors()).unwrap(),
    ]);
    results
      .filter((result) => result.status === "rejected")
      .forEach((result) => toast.error(String(result.reason)));
  }, [dispatch]);
  useEffect(() => {
    void loadDashboard();
  }, [loadDashboard]);

  const stats = [
    {
      label: "All appointments",
      value: appointments.length,
      Icon: CalendarDays,
      loading: appointmentLoading,
    },
    {
      label: "Confirmed visits",
      value: appointments.filter((item) => item.status === "booked").length,
      Icon: Users,
      loading: appointmentLoading,
    },
    {
      label: "Listed doctors",
      value: doctors.length,
      Icon: Stethoscope,
      loading: doctorLoading,
    },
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
        {stats.map(({ label, value, Icon, loading }) => (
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
              Review patient names, visit times, and booking status.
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
              Add specialists and maintain available appointment times.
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
};
export default memo(AdminDashboardPage);
