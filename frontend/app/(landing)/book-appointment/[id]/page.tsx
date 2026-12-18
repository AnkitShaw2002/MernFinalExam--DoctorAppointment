"use client";

import { memo, useCallback, useEffect, useState } from "react";
import { Suspense } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ValidationError } from "yup";
import { CalendarDays, Clock3, Stethoscope, UserRound } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/component/common/skeleton";
import SlotSelector from "@/component/layout/landing/SlotSelector";
import type { AppointmentSlot } from "@/features/typescript/type/appointment.type";
import { useAppDispatch, useAppSelector } from "@/services/helper/redux";
import { getAllDoctors } from "@/features/redux-toolkit/slice/doctor.slice";
import { createAppointment } from "@/features/redux-toolkit/slice/appointment.slice";
import { appointmentSchema } from "@/features/validation/appointment.validation";

const BookingPageContent = () => {
  const params = useParams<{ id: string }>();
  const id = params.id;
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { data: doctors, loading: doctorLoading } = useAppSelector(
    (state) => state.doctor,
  );
  const booking = useAppSelector((state) => state.appointment.loading.create);
  const role = useAppSelector((state) => state.auth.role);
  const doctor = doctors.find((item) => item._id === id);
  const [selected, setSelected] = useState<AppointmentSlot | null>(null);
  const [loaded, setLoaded] = useState(false);
  const loadDoctors = useCallback(async () => {
    try {
      await dispatch(getAllDoctors()).unwrap();
    } catch (error) {
      toast.error(String(error));
    } finally {
      setLoaded(true);
    }
  }, [dispatch]);
  useEffect(() => {
    void loadDoctors();
  }, [loadDoctors]);
  const selectSlot = useCallback(
    (slot: AppointmentSlot) =>
      setSelected({ date: slot.date, time: slot.time }),
    [],
  );
  const submitBooking = useCallback(async () => {
    let bookingDetails;
    try {
      bookingDetails = await appointmentSchema.validate({
        doctorId: doctor?._id ?? "",
        date: selected?.date ?? "",
        time: selected?.time ?? "",
      });
    } catch (error) {
      toast.error(
        error instanceof ValidationError
          ? error.errors[0]
          : "Select an appointment time to continue.",
      );
      return;
    }

    if (role !== "user") {
      toast.error("Sign in as a patient to book an appointment.");
      router.push("/login");
      return;
    }
    try {
      await dispatch(createAppointment(bookingDetails)).unwrap();
      toast.success("Appointment booked.");
      router.push("/user/my-appointment");
    } catch (error) {
      toast.error(String(error));
    }
  }, [dispatch, doctor, role, router, selected]);
  const formatDate = (date: string) =>
    new Intl.DateTimeFormat("en", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(new Date(date));
  const isLoading = doctorLoading.get || !loaded;

  return (
    <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/doctors"
        className="text-sm font-medium text-primary hover:underline"
      >
        ← Back to doctors
      </Link>
      <div className="mt-6 max-w-2xl">
        <Badge variant="secondary" className="gap-1.5 rounded-full">
          <CalendarDays className="size-3.5" />
          Appointment booking
        </Badge>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Choose a time for your visit.
        </h1>
        <p className="mt-3 text-muted-foreground">
          Select an available appointment time. Your booking is confirmed after
          submission.
        </p>
      </div>
      {isLoading ? (
        <div className="mt-8 grid gap-4 md:grid-cols-[.8fr_1.2fr]">
          <Skeleton className="h-64 rounded-2xl" />
          <Skeleton className="h-64 rounded-2xl" />
        </div>
      ) : !doctor ? (
        <Card className="mt-8 rounded-2xl">
          <CardContent className="py-14 text-center">
            <Stethoscope className="mx-auto size-8 text-muted-foreground" />
            <h2 className="mt-4 font-semibold">Doctor unavailable</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              This doctor may have been removed or has no open times.
            </p>
            <Button asChild className="mt-5">
              <Link href="/doctors">Browse doctors</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-8 grid gap-5 md:grid-cols-[.8fr_1.2fr]">
          <Card className="h-fit rounded-2xl">
            <CardContent className="p-6">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                <UserRound className="size-7" />
              </div>
              <h2 className="mt-5 text-xl font-semibold">Dr. {doctor.name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                {doctor.specialization}
              </p>
              <div className="mt-6 border-t border-border pt-5">
                <p className="text-xs text-muted-foreground">
                  Consultation fee
                </p>
                <p className="mt-1 text-2xl font-semibold">₹{doctor.fees}</p>
              </div>
              <div className="mt-5 rounded-xl bg-muted/70 p-4 text-sm">
                <p className="flex items-center gap-2 font-medium">
                  <Clock3 className="size-4 text-primary" />
                  {doctor.availableSlots.length} available times
                </p>
                <p className="mt-2 leading-5 text-muted-foreground">
                  Choose an open date and time.
                </p>
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-2xl">
            <CardContent className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-lg font-semibold">Available times</h2>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Choose one appointment slot.
                  </p>
                </div>
                <span className="text-xs font-medium text-muted-foreground">
                  Step {selected ? "2" : "1"} of 2
                </span>
              </div>
              <Progress
                value={selected ? 100 : 50}
                aria-label="Appointment booking progress"
                className="mt-4"
              />
              {doctor.availableSlots.length ? (
                <div className="mt-5">
                  <SlotSelector
                    slots={doctor.availableSlots}
                    selected={selected}
                    onSelect={selectSlot}
                  />
                </div>
              ) : (
                <p className="mt-5 rounded-xl border border-dashed border-border p-8 text-center text-sm text-muted-foreground">
                  No appointment times are currently available.
                </p>
              )}
              <div className="mt-6 rounded-xl bg-muted/60 p-4">
                <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Your selection
                </p>
                <p className="mt-2 text-sm font-medium">
                  {selected
                    ? `${formatDate(selected.date)} at ${selected.time}`
                    : "Choose a time to continue"}
                </p>
              </div>
              <Button
                size="lg"
                className="mt-5 w-full"
                disabled={!selected || booking}
                onClick={() => void submitBooking()}
              >
                {booking ? "Booking..." : "Confirm appointment"}
              </Button>
              <p className="mt-3 text-center text-xs text-muted-foreground">
                The slot is secured after booking succeeds.
              </p>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};
const MemoizedBookingPageContent = memo(BookingPageContent);

export default function BookingPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto min-h-[50vh] max-w-5xl px-5 py-16 text-sm text-muted-foreground">
          Loading appointment details...
        </div>
      }
    >
      <MemoizedBookingPageContent />
    </Suspense>
  );
}
