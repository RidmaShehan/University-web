import { CalendarDays, Clock, MapPin, Search } from "lucide-react";
import { PublicShell } from "@/components/site-shell";
import { ButtonLink, PageHero, SectionHeader } from "@/components/ui";
import { slugify } from "@/lib/data";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function EventsPage() {
  const events = await prisma.event.findMany({
    where: { status: 'PUBLISHED' },
    orderBy: { date: 'asc' }
  });

  return (
    <PublicShell>
      <PageHero
        eyebrow="Events"
        title="Experience the academic life of the university."
        text="Attend open days, lectures, career weeks, exhibitions, and research forums hosted by our schools and student communities."
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Upcoming"
            title="Featured events"
            text="The admin panel includes an events module for publishing dates, locations, types, and registration workflows."
          />
          {events.length === 0 ? (
            <div className="mt-10 p-12 text-center flex flex-col items-center justify-center bg-[var(--soft)] rounded-xl border border-[var(--line)]">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4">
                <Search className="text-gray-400" size={24} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">No Upcoming Events</h3>
              <p className="text-sm text-gray-500 max-w-md mx-auto">There are currently no events scheduled. Please check back later for updates.</p>
            </div>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {events.map((event) => (
                <article key={event.id} className="rounded-lg border border-[var(--line)] p-6">
                  <div className="flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full bg-[#eef7fc] px-3 py-1 text-[var(--brand-blue)]">{event.type}</span>
                    <span className="rounded-full bg-[#fff0ee] px-3 py-1 text-[var(--brand-red)]">Registration open</span>
                  </div>
                  <h3 className="mt-5 text-2xl font-semibold text-[var(--ink)]">{event.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{event.summary}</p>
                  <div className="mt-6 grid gap-3 border-t border-[var(--line)] pt-5 text-sm text-[var(--muted)] sm:grid-cols-3">
                    <p className="flex items-center gap-2"><CalendarDays size={16} />{new Date(event.date).toLocaleDateString("en", { month: "short", day: "numeric", year: "numeric" })}</p>
                    <p className="flex items-center gap-2"><Clock size={16} />{event.time}</p>
                    <p className="flex items-center gap-2"><MapPin size={16} />{event.location}</p>
                  </div>
                  <Link
                    href={`/events/${event.slug}`}
                    className="mt-6 inline-flex text-sm font-semibold text-[var(--brand-blue)] hover:text-[var(--brand-red)]"
                  >
                    View event details
                  </Link>
                </article>
              ))}
            </div>
          )}
          <div className="mt-10">
            <ButtonLink href="/contact">Ask admissions about an event</ButtonLink>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
