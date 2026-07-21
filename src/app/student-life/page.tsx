import { HeartPulse, LibraryBig, UsersRound } from "lucide-react";
import { PublicShell } from "@/components/site-shell";
import { PageHero, SectionHeader } from "@/components/ui";
import { studentServices } from "@/lib/data";

export default function StudentLifePage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Student life"
        title="A calm campus experience with support around every student."
        text="Student life pages help international students understand belonging, support, accommodation, wellbeing, library services, clubs, and career development."
      />
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHeader
            eyebrow="Support"
            title="Services that make study feel manageable."
            text="This page rounds out the university experience beyond programs and events."
          />
          <div className="grid gap-4 sm:grid-cols-2">
            {studentServices.map((service) => (
              <article key={service} className="rounded-lg border border-[var(--line)] p-5">
                <h2 className="font-semibold text-[var(--ink)]">{service}</h2>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">Service details, booking links, staff contacts, and FAQs can be added by the admin team.</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-[var(--line)] bg-[var(--soft)] py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: UsersRound, title: "Clubs and societies" },
            { icon: HeartPulse, title: "Wellbeing" },
            { icon: LibraryBig, title: "Learning resources" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-[var(--line)] bg-white p-5">
                <Icon size={22} className="text-[var(--brand-blue)]" />
                <h2 className="mt-4 font-semibold text-[var(--ink)]">{item.title}</h2>
              </article>
            );
          })}
        </div>
      </section>
    </PublicShell>
  );
}
