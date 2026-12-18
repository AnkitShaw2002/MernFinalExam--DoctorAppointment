"use client";

import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { CalendarDays, RefreshCw, Search } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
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
import { useAppDispatch, useAppSelector } from "@/services/helper/redux";
import { getAllAppointments } from "@/features/redux-toolkit/slice/appointment.slice";

const PAGE_SIZE = 10;
const AdminAppointmentsPage = () => {
  const dispatch = useAppDispatch();
  const items = useAppSelector((state) => state.appointment.all);
  const loading = useAppSelector((state) => state.appointment.loading.all);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const load = useCallback(async () => {
    try {
      await dispatch(getAllAppointments()).unwrap();
    } catch (error) {
      toast.error(String(error));
    }
  }, [dispatch]);
  useEffect(() => {
    void load();
  }, [load]);
  const filtered = useMemo(
    () =>
      items.filter((item) =>
        `${item.doctor?.name || item.doctorId?.name || ""} ${item.doctor?.specialization || item.doctorId?.specialization || ""} ${item.patient?.name || ""} ${item.patient?.email || ""}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    [items, query],
  );
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const formatDate = (value: string) =>
    new Intl.DateTimeFormat("en", {
      year: "numeric",
      month: "short",
      day: "numeric",
    }).format(new Date(value));

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge variant="secondary" className="gap-1.5 rounded-full">
            <CalendarDays className="size-3.5" />
            Administration
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            All appointments
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Review bookings made across the clinic.
          </p>
        </div>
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
      </div>
      <Card className="overflow-hidden rounded-2xl">
        <div className="flex flex-col gap-4 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">Appointment register</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {loading
                ? "Loading bookings..."
                : `${filtered.length} matching bookings`}
            </p>
          </div>
          <label className="relative w-full sm:max-w-xs">
            <span className="sr-only">Search appointment records</span>
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              className="pl-9"
              placeholder="Search patient or doctor"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setPage(1);
              }}
            />
          </label>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Doctor</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Time</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 6 }, (_, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={6}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  </TableRow>
                ))
              ) : visible.length ? (
                visible.map((item) => (
                  <TableRow key={item._id}>
                    <TableCell>
                      <p className="font-medium">
                        {item.patient?.name || "Patient"}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.patient?.email}
                      </p>
                    </TableCell>
                    <TableCell className="font-medium">
                      Dr. {item.doctor?.name || item.doctorId?.name || "Doctor"}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {item.doctor?.specialization ||
                        item.doctorId?.specialization ||
                        "—"}
                    </TableCell>
                    <TableCell>{formatDate(item.date)}</TableCell>
                    <TableCell>{item.time}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.status === "booked" ? "default" : "secondary"
                        }
                      >
                        {item.status === "booked" ? "Confirmed" : "Cancelled"}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={6}
                    className="h-40 text-center text-muted-foreground"
                  >
                    No appointment records found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {!loading && (
          <Pagination
            pageCount={Math.ceil(filtered.length / PAGE_SIZE)}
            currentPage={page}
            onPageChange={setPage}
          />
        )}
      </Card>
    </div>
  );
};
export default memo(AdminAppointmentsPage);
