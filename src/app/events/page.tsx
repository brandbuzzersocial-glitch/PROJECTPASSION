import type { Metadata } from "next";
import { MapPin, Monitor } from "lucide-react";
import { PageHeader } from "@/components/common/PageHeader";
import { AddToCalendar } from "@/components/hospitality/AddToCalendar";
import { getEvents } from "@/lib/hospitality/service";
import { requireHospitality } from "@/lib/hospitality/guard";
import { eventDateParts, formatEventWhen } from "@/lib/hospitality/ui";
import type { HospitalityEvent } from "@/lib/hospitality/types";
import { buildMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = buildMetadata({
  title: "Events & Webinars",
  description: "Hospitality webinars, conferences, roundtables and awards from Project Passion.",
  path: "/events",
});

function EventCard({ e, past }: { e: HospitalityEvent; past?: boolean }) {
  const { day, month } = eventDateParts(e.starts_at);
  const online = e.location === "Online";
  return (
    <li id={e.slug} className="grid grid-cols-[4.5rem_minmax(0,1fr)] gap-5 border-b border-line py-6 last:border-b-0">
      <div className={`flex flex-col items-center justify-center self-start py-3 text-white ${past ? "bg-subtle" : "bg-navy"}`}>
        <span className="headline text-2xl leading-none">{day}</span>
        <span className="kicker mt-1 text-[0.6875rem]">{month}</span>
      </div>
      <div className="min-w-0">
        <p className="kicker text-[0.6875rem] text-accent">{e.type}</p>
        <h3 className="headline mt-1 text-xl text-ink">{e.title}</h3>
        <p className="mt-1 text-sm text-muted">
          <span className="inline-flex items-center gap-1">
            {online ? <Monitor className="size-3.5" aria-hidden="true" /> : <MapPin className="size-3.5" aria-hidden="true" />}
            {e.location}
          </span>{" "}
          · {formatEventWhen(e.starts_at, e.ends_at)}
        </p>
        <p className="mt-2 max-w-2xl text-ink-soft">{e.summary}</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {e.topics.map((t) => (
            <li key={t} className="rounded-full bg-paper-warm px-2.5 py-0.5 text-xs text-ink-soft">{t}</li>
          ))}
        </ul>
        {!past && (
          <div className="mt-4 flex flex-wrap gap-3">
            <a
              href={`mailto:events@example.com?subject=${encodeURIComponent(`Register interest: ${e.title}`)}`}
              className="inline-flex items-center rounded-xs bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-ink"
            >
              Register interest<span className="sr-only">: {e.title}</span>
            </a>
            <AddToCalendar event={e} url={`${siteConfig.url}/events#${e.slug}`} />
          </div>
        )}
      </div>
    </li>
  );
}

export default async function EventsPage() {
  requireHospitality();
  const { upcoming, past } = await getEvents();
  return (
    <div className="container-page">
      <PageHeader
        title="Events & Webinars"
        kicker="Learn and connect"
        description="Webinars, conferences, roundtables and awards for hoteliers and the people who work with them."
        breadcrumbs={[{ name: "Events & Webinars", href: "/events" }]}
      />
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section aria-labelledby="upcoming-events" className="mt-6">
          <h2 id="upcoming-events" className="headline text-2xl text-navy">Upcoming</h2>
          {upcoming.length ? <ul>{upcoming.map((e) => <EventCard key={e.id} e={e} />)}</ul> : <p className="py-8 text-muted">New events will be announced soon.</p>}
          {past.length > 0 && (
            <>
              <h2 className="headline mt-12 text-2xl text-navy">Past events</h2>
              <ul>{past.map((e) => <EventCard key={e.id} e={e} past />)}</ul>
            </>
          )}
        </section>
        <aside className="mt-6 space-y-6 lg:sticky lg:top-20 lg:self-start">
          <div className="bg-navy p-6 text-white">
            <p className="kicker text-[#ffb08f]">Partner with us</p>
            <p className="headline mt-2 text-xl">Sponsor a webinar or event</p>
            <p className="mt-2 text-sm text-white/75">Put your brand in front of hotel decision-makers.</p>
            <a href="/contact" className="kicker mt-4 inline-flex rounded-xs bg-accent px-4 py-2.5 text-white hover:bg-accent-ink">Get in touch</a>
          </div>
          <p className="text-sm text-muted">Sample events: dates, venues and programmes are fictional. Registration opens once booking is connected.</p>
        </aside>
      </div>
    </div>
  );
}
