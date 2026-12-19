import Link from "next/link";
import { cn } from "@/lib/utils";

const SIZES = {
  leaderboard: { w: 728, h: 90, label: "728 × 90" },
  mrec: { w: 300, h: 250, label: "300 × 250" },
  billboard: { w: 970, h: 250, label: "970 × 250" },
} as const;

/**
 * Reserved advertising space. Until an ad server is connected it shows a
 * clearly-labelled house ad. The box always reserves its exact size, so adding
 * real ads later causes no layout shift.
 */
export function AdSlot({ size, className }: { size: keyof typeof SIZES; className?: string }) {
  const s = SIZES[size];
  return (
    <aside aria-label="Advertisement" className={cn("mx-auto w-full", className)} style={{ maxWidth: s.w }}>
      <p className="mb-1 text-center text-[0.625rem] uppercase tracking-[0.18em] text-subtle">Advertisement</p>
      <Link
        href="/contact"
        className="group flex w-full flex-col items-center justify-center gap-1 border border-dashed border-line bg-paper-warm px-4 text-center transition-colors hover:border-accent"
        style={{ aspectRatio: `${s.w} / ${s.h}` }}
      >
        <span className="kicker text-navy">Advertise with Project Passion</span>
        {size !== "leaderboard" && (
          <span className="max-w-[16rem] text-sm text-muted">Reach hotel owners, operators and hospitality professionals.</span>
        )}
        <span className="text-[0.6875rem] text-subtle group-hover:text-accent">{s.label} · Get in touch →</span>
      </Link>
    </aside>
  );
}
