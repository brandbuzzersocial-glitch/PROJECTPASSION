"use client";

import { CalendarPlus } from "lucide-react";
import type { HospitalityEvent } from "@/lib/hospitality/types";

const icsDate = (iso: string) => iso.replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/[,;]/g, (m) => `\\${m}`).replace(/\n/g, "\\n");

/** Downloads a standard .ics file that opens in Apple Calendar, Outlook or Google Calendar. */
export function AddToCalendar({ event, url }: { event: HospitalityEvent; url: string }) {
  return (
    <button
      type="button"
      onClick={() => {
        const ics = [
          "BEGIN:VCALENDAR",
          "VERSION:2.0",
          "PRODID:-//Project Passion//Events//EN",
          "BEGIN:VEVENT",
          `UID:${event.id}@projectpassion`,
          `DTSTAMP:${icsDate(new Date().toISOString())}`,
          `DTSTART:${icsDate(event.starts_at)}`,
          `DTEND:${icsDate(event.ends_at)}`,
          `SUMMARY:${esc(event.title)}`,
          `DESCRIPTION:${esc(`${event.summary}\n${url}`)}`,
          `LOCATION:${esc(event.location)}`,
          "END:VEVENT",
          "END:VCALENDAR",
        ].join("\r\n");
        const href = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
        const a = document.createElement("a");
        a.href = href;
        a.download = `${event.slug}.ics`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(href);
      }}
      className="inline-flex items-center gap-1.5 rounded-xs border border-navy px-3.5 py-2 text-sm font-semibold text-navy hover:bg-navy hover:text-white"
    >
      <CalendarPlus className="size-4" aria-hidden="true" /> Add to calendar
      <span className="sr-only">: {event.title}</span>
    </button>
  );
}
