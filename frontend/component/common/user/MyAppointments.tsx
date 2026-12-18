"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import {
  CalendarDays,
  CalendarPlus,
  Clock3,
  RefreshCw,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/component/common/skeleton";
import Pagination from "@/component/common/pagination";
import { apiError, apiGet, apiPatch } from "@/services/api";
import type { Appointment } from "@/features/typescript/interface/api.interface";

const PAGE_SIZE = 8;
const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("en", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(date));

export default function MyAppointmentsPage() {
  const [items, setItems] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [cancelling, setCancelling] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await apiGet<Appointment[]>("/my-appointments");
      setItems(data || []);
    } catch (error) {
      toast.error(apiError(error));
    } finally {
      setLoading(false);
    }
  }, []);
  useEffect(() => {
    const timer = window.setTimeout(() => {
      void load();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [load]);
  const cancel = async (id: string) => {
    setCancelling(id);
    try {
      const result = await apiPatch<Appointment>(`/appointments/${id}/cancel`);
      toast.success(result.message || "Appointment cancelled.");
      setItems((list) =>
        list.map((item) =>
          item._id === id ? { ...item, status: "cancelled" } : item,
        ),
      );
    } catch (error) {
      toast.error(apiError(error));
    } finally {
      setCancelling("");
    }
  };
  const pageCount = Math.ceil(items.length / PAGE_SIZE);
  const visible = items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge variant="secondary" className="gap-1.5 rounded-full">
            <CalendarDays className="size-3.5" />
            Your care
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            My appointments
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Review upcoming visits and manage your bookings.
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => void load()}
            disabled={loading}
          >
            <RefreshCw
              className={`mr-2 size-4 ${loading ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
          <Button asChild>
            <Link href="/doctors">
              <CalendarPlus className="mr-2 size-4" />
              Book a visit
            </Link>
          </Button>
        </div>
      </div>
      <Card className="overflow-hidden rounded-2xl">
        <div className="flex items-center justify-between border-b border-border px-5 py-4">
          <div>
            <h2 className="font-semibold">Appointment history</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {loading
                ? "Loading your visits…"
                : `${items.length} appointments`}
            </p>
          </div>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }, (_, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={6}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  </TableRow>
                ))
              ) : visible.length ? (
                visible.map((appointment) => (
                  <TableRow key={appointment._id}>
                    <TableCell className="font-medium">
                      Dr. {appointment.doctorId?.name || "Doctor"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {appointment.doctorId?.specialization || "—"}
                    </TableCell>
                    <TableCell>{dateLabel(appointment.date)}</TableCell>
                    <TableCell>
                      <span className="flex items-center gap-2">
                        <Clock3 className="size-3.5 text-muted-foreground" />
                        {appointment.time}
                      </span>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          appointment.status === "booked"
                            ? "default"
                            : "secondary"
                        }
                        className={
                          appointment.status === "cancelled"
                            ? "text-muted-foreground"
                            : ""
                        }
                      >
                        {appointment.status === "booked"
                          ? "Confirmed"
                          : "Cancelled"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {appointment.status === "booked" ? (
                        <Button
                          variant="outline"
                          size="sm"
                          disabled={cancelling === appointment._id}
                          onClick={() => void cancel(appointment._id)}
                        >
                          <XCircle className="mr-1.5 size-3.5" />
                          {cancelling === appointment._id
                            ? "Cancelling…"
                            : "Cancel"}
                        </Button>
                      ) : (
                        <span className="text-xs text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="h-48 text-center">
                    <CalendarDays className="mx-auto mb-3 size-7 text-muted-foreground" />
                    <p className="font-medium">No appointments yet</p>
                    <p className="mt-1 text-sm text-muted-foreground">
                      Find a doctor to schedule your first visit.
                    </p>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {!loading && (
          <Pagination
            pageCount={pageCount}
            currentPage={page}
            onPageChange={setPage}
          />
        )}
      </Card>
    </div>
  );
}
