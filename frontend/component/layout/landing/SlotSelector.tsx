"use client";

import { memo } from "react";
import { CalendarDays, Check, Clock3 } from "lucide-react";
import type { SlotSelectorProps } from "@/features/typescript/interface/component.interface";
const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));

function SlotSelector({ slots, selected, onSelect }: SlotSelectorProps) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {slots.map((slot, index) => {
        const active =
          selected?.date === slot.date && selected.time === slot.time;
        return (
          <button
            key={slot._id || `${slot.date}-${slot.time}-${index}`}
            type="button"
            aria-pressed={active}
            onClick={() => onSelect(slot)}
            className={`rounded-xl border p-4 text-left transition ${active ? "border-primary bg-primary/5 ring-2 ring-primary/20" : "border-border hover:border-primary/40 hover:bg-muted/50"}`}
          >
            <span className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 text-sm font-medium">
                <CalendarDays className="size-4 text-primary" />
                {formatDate(slot.date)}
              </span>
              {active && <Check className="size-4 text-primary" />}
            </span>
            <span className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <Clock3 className="size-4" />
              {slot.time}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default memo(SlotSelector);
