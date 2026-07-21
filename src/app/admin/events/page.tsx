import { CalendarPlus, Search } from "lucide-react";
import { AdminButton, AdminShell } from "@/components/admin-shell";
import { prisma } from "@/lib/prisma";

export default async function AdminEventsPage() {
  const events = await prisma.event.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <AdminShell
      title="Events"
      activeHref="/admin/events"
      actions={<AdminButton><CalendarPlus size={16} />Schedule event</AdminButton>}
    >
      {events.length === 0 ? (
        <div className="p-12 text-center flex flex-col items-center justify-center bg-white rounded-xl border border-[var(--line)]">
          <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
            <Search className="text-gray-400" size={24} />
          </div>
          <h3 className="text-lg font-bold text-gray-900 mb-1">No Events Found</h3>
          <p className="text-sm text-gray-500 max-w-md mx-auto">You haven't created any events yet. Get started by clicking the "Schedule event" button above.</p>
        </div>
      ) : (
        <section className="grid gap-4 lg:grid-cols-2">
          {events.map((event) => (
            <article key={event.id} className="rounded-lg border border-[var(--line)] bg-white p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-red)]">{event.type}</p>
                  <h2 className="mt-3 text-xl font-semibold text-[var(--ink)]">{event.title}</h2>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${event.status === 'PUBLISHED' ? 'bg-[#edf8f3] text-[#0a7c50]' : 'bg-gray-100 text-gray-600'}`}>{event.status}</span>
              </div>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)]">{event.summary}</p>
              <div className="mt-5 grid gap-2 border-t border-[var(--line)] pt-5 text-sm text-[var(--muted)] sm:grid-cols-3">
                <span>{event.date}</span>
                <span>{event.time}</span>
                <span>{event.location}</span>
              </div>
            </article>
          ))}
        </section>
      )}
    </AdminShell>
  );
}
