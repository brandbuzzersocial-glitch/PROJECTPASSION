"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const getSnapshot = () =>
  new Intl.DateTimeFormat("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(
    new Date(),
  );
const getServerSnapshot = () => null;

/**
 * Today's date in the reader's own time zone. Rendered in the browser so the
 * static shell stays cacheable; a fixed-width placeholder prevents layout shift.
 */
export function TodayDate({ className }: { className?: string }) {
  const today = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <span className={className} suppressHydrationWarning>
      {today ?? <span className="inline-block w-44" aria-hidden="true" />}
    </span>
  );
}
