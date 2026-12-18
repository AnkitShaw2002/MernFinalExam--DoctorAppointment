"use client";

import { memo, useCallback, useEffect } from "react";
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
import { Skeleton } from "@/component/common/skeleton";
import { useAppDispatch, useAppSelector } from "@/services/helper/redux";
import { getMyAppointments } from "@/features/redux-toolkit/slice/appointment.slice";

const UserDashboardPage = () => {
  const dispatch = useAppDispatch();
  const appointments = useAppSelector((state) => state.appointment.mine);
  const loading = useAppSelector((state) => state.appointment.loading.mine);
  const loadAppointments = useCallback(async () => {
    try {
      await dispatch(getMyAppointments()).unwrap();
    } catch (error) {
      toast.error(String(error));
    }
  }, [dispatch]);
  useEffect(() => {
    void loadAppointments();
  }, [loadAppointments]);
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
        {[
          {
            label: "Upcoming appointments",
            value: upcoming.length,
            Icon: CalendarDays,
          },
          {
            label: "All appointments",
            value: appointments.length,
            Icon: HeartPulse,
          },
        ].map(({ label, value, Icon }) => (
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
            <span className="flex size-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Stethoscope className="size-5" />
            </span>
            <h2 className="mt-5 text-lg font-semibold">Find a doctor</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">
              Browse specialists, compare fees, and choose an available time.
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
              View your booking history or cancel a visit if plans change.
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
};
export default memo(UserDashboardPage);
