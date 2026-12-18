"use client";

import { memo, useCallback, useEffect, useState, type FormEvent } from "react";
import { Plus, Stethoscope, Trash2 } from "lucide-react";
import { ValidationError } from "yup";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
import {
  createDoctor,
  getAllDoctors,
} from "@/features/redux-toolkit/slice/doctor.slice";
import { doctorSchema } from "@/features/validation/doctor.validation";
import type { SlotDraft } from "@/features/typescript/type/appointment.type";
import type { DoctorFormValues } from "@/features/typescript/type/doctor.type";

const PAGE_SIZE = 8;
const DoctorManagementPage = () => {
  const dispatch = useAppDispatch();
  const doctors = useAppSelector((state) => state.doctor.data);
  const loading = useAppSelector((state) => state.doctor.loading.get);
  const saving = useAppSelector((state) => state.doctor.loading.create);
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [name, setName] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [fees, setFees] = useState("");
  const [today, setToday] = useState("");
  const [slots, setSlots] = useState<SlotDraft[]>([{ date: "", time: "" }]);
  const load = useCallback(async () => {
    try {
      await dispatch(getAllDoctors()).unwrap();
    } catch (error) {
      toast.error(String(error));
    }
  }, [dispatch]);
  useEffect(() => {
    void load();
  }, [load]);
  const updateSlot = useCallback(
    (index: number, key: keyof SlotDraft, value: string) =>
      setSlots((current) =>
        current.map((slot, i) =>
          i === index ? { ...slot, [key]: value } : slot,
        ),
      ),
    [],
  );
  const submit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      try {
        const doctorDetails: DoctorFormValues = await doctorSchema.validate({
          name,
          specialization,
          fees,
          availableSlots: slots,
        });
        await dispatch(createDoctor(doctorDetails)).unwrap();
        toast.success("Doctor added.");
        setName("");
        setSpecialization("");
        setFees("");
        setSlots([{ date: "", time: "" }]);
        setOpen(false);
      } catch (error) {
        toast.error(
          error instanceof ValidationError ? error.errors[0] : String(error),
        );
      }
    },
    [dispatch, fees, name, slots, specialization],
  );
  const visible = doctors.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-7">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <Badge variant="secondary" className="gap-1.5 rounded-full">
            <Stethoscope className="size-3.5" />
            Administration
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">
            Doctor management
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Maintain the specialist directory and appointment availability.
          </p>
        </div>
        <Button
          onClick={() => {
            setToday(new Date().toISOString().slice(0, 10));
            setOpen(true);
          }}
        >
          <Plus className="mr-2 size-4" />
          Add doctor
        </Button>
      </div>
      <Card className="overflow-hidden rounded-2xl">
        <div className="border-b border-border p-5">
          <h2 className="font-semibold">Doctors</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {loading ? "Loading doctors..." : `${doctors.length} listed`}
          </p>
        </div>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Specialty</TableHead>
                <TableHead>Consultation fee</TableHead>
                <TableHead>Available times</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading ? (
                Array.from({ length: 5 }, (_, index) => (
                  <TableRow key={index}>
                    <TableCell colSpan={4}>
                      <Skeleton className="h-5 w-full" />
                    </TableCell>
                  </TableRow>
                ))
              ) : visible.length ? (
                visible.map((doctor) => (
                  <TableRow key={doctor._id}>
                    <TableCell className="font-medium">
                      Dr. {doctor.name}
                    </TableCell>
                    <TableCell>
                      <Badge variant="secondary">{doctor.specialization}</Badge>
                    </TableCell>
                    <TableCell>₹{doctor.fees}</TableCell>
                    <TableCell>{doctor.availableSlots?.length || 0}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={4}
                    className="h-40 text-center text-muted-foreground"
                  >
                    No doctors yet. Add the first specialist to get started.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
        {!loading && (
          <Pagination
            pageCount={Math.ceil(doctors.length / PAGE_SIZE)}
            currentPage={page}
            onPageChange={setPage}
          />
        )}
      </Card>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Add a doctor</DialogTitle>
            <DialogDescription>
              Add a specialist and their available appointment times.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={submit} className="grid gap-5 py-2">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="doctor-name">Doctor name</Label>
                <Input
                  id="doctor-name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="doctor-specialty">Specialty</Label>
                <Input
                  id="doctor-specialty"
                  value={specialization}
                  onChange={(event) => setSpecialization(event.target.value)}
                  required
                />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="doctor-fees">Consultation fee (₹)</Label>
              <Input
                id="doctor-fees"
                type="number"
                min="0"
                value={fees}
                onChange={(event) => setFees(event.target.value)}
                required
              />
            </div>
            <div className="grid gap-3">
              <div className="flex items-center justify-between">
                <Label>Available appointment times</Label>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setSlots((current) => [...current, { date: "", time: "" }])
                  }
                >
                  <Plus className="mr-1.5 size-3.5" />
                  Add time
                </Button>
              </div>
              {slots.map((slot, index) => (
                <div
                  key={index}
                  className="grid grid-cols-[1fr_1fr_auto] items-end gap-2"
                >
                  <div className="grid gap-2">
                    <Label
                      htmlFor={`slot-date-${index}`}
                      className="text-xs text-muted-foreground"
                    >
                      Date
                    </Label>
                    <Input
                      id={`slot-date-${index}`}
                      type="date"
                      min={today}
                      value={slot.date}
                      onChange={(event) =>
                        updateSlot(index, "date", event.target.value)
                      }
                      required
                    />
                  </div>
                  <div className="grid gap-2">
                    <Label
                      htmlFor={`slot-time-${index}`}
                      className="text-xs text-muted-foreground"
                    >
                      Time
                    </Label>
                    <Input
                      id={`slot-time-${index}`}
                      type="time"
                      value={slot.time}
                      onChange={(event) =>
                        updateSlot(index, "time", event.target.value)
                      }
                      required
                    />
                  </div>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    aria-label="Remove time"
                    disabled={slots.length === 1}
                    onClick={() =>
                      setSlots((current) =>
                        current.filter((_, i) => i !== index),
                      )
                    }
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              ))}
            </div>
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={() => setOpen(false)}
              >
                Close
              </Button>
              <Button type="submit" disabled={saving}>
                {saving ? "Saving..." : "Add doctor"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
};
export default memo(DoctorManagementPage);
