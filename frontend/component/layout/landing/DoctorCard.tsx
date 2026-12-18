"use client";

import { memo } from "react";
import { ArrowRight, UserRound } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { DoctorCardProps } from "@/features/typescript/interface/component.interface";

const dateLabel = (date: string) =>
  new Intl.DateTimeFormat("en", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(date));

function DoctorCard({ doctor, onBook }: DoctorCardProps) {
  return (
    <Card className="group overflow-hidden rounded-2xl border-border/80 transition hover:-translate-y-0.5 hover:shadow-lg">
      <CardContent className="p-6">
        <div className="flex items-start justify-between">
          <div className="flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <UserRound className="size-6" />
          </div>
          <Badge variant="secondary" className="rounded-full">
            Available
          </Badge>
        </div>
        <h3 className="mt-5 text-lg font-semibold">Dr. {doctor.name}</h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {doctor.specialization}
        </p>
        <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
          <div>
            <p className="text-xs text-muted-foreground">Consultation fee</p>
            <p className="mt-1 font-semibold">₹{doctor.fees}</p>
          </div>
          <p className="text-right text-xs text-muted-foreground">
            {doctor.availableSlots?.length || 0} open times
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {doctor.availableSlots?.slice(0, 2).map((slot, index) => (
            <span
              key={slot._id || index}
              className="rounded-md bg-muted px-2.5 py-1.5 text-xs text-muted-foreground"
            >
              {dateLabel(slot.date)} · {slot.time}
            </span>
          ))}
        </div>
        <Button
          className="mt-5 w-full"
          disabled={!doctor.availableSlots?.length}
          onClick={() => onBook(doctor._id)}
        >
          Book appointment <ArrowRight className="ml-2 size-4" />
        </Button>
      </CardContent>
    </Card>
  );
}

export default memo(DoctorCard);
