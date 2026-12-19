import type { HotelOpening } from "./types";

/** Badge colours for opening status (all pass WCAG AA). */
export const statusStyle: Record<HotelOpening["status"], string> = {
  Opened: "bg-[#e3f1e8] text-[#1f6f43]",
  "Opening soon": "bg-accent-soft text-accent-ink",
  "Under construction": "bg-[#fff3d6] text-[#7a5300]",
  Announced: "bg-paper-deep text-navy",
};

const day = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
const time = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "UTC" });

export function formatEventWhen(startIso: string, endIso: string) {
  const s = new Date(startIso), e = new Date(endIso);
  const sameDay = startIso.slice(0, 10) === endIso.slice(0, 10);
  return sameDay ? `${day.format(s)} · ${time.format(s)}–${time.format(e)} UTC` : `${day.format(s)} – ${day.format(e)}`;
}

export function eventDateParts(iso: string) {
  const d = new Date(iso);
  return {
    day: new Intl.DateTimeFormat("en-GB", { day: "2-digit", timeZone: "UTC" }).format(d),
    month: new Intl.DateTimeFormat("en-GB", { month: "short", timeZone: "UTC" }).format(d).toUpperCase(),
  };
}
