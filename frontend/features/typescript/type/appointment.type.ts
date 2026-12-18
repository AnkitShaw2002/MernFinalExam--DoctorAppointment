import type { AvailableSlot } from "@/features/typescript/interface/api.interface";

export type AppointmentSlot = AvailableSlot;

export type CreateBooking = {
  doctorId: string;
  date: string;
  time: string;
};

export type SlotInput = Pick<AvailableSlot, "date" | "time">;
export type SlotDraft = SlotInput;
