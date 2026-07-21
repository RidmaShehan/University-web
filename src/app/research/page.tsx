import { Microscope, Network, Newspaper } from "lucide-react";
import { PublicShell } from "@/components/site-shell";
import { PageHero, SectionHeader } from "@/components/ui";
import { news } from "@/lib/data";

export default function ResearchPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Research"
        title="Purposeful research across technology, health, society, and enterprise."
        text="A professional university website needs a visible research identity for credibility, partnerships, public lectures, and postgraduate recruitment."
      />
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            eyebrow="Research centers"
            title="Centers designed for collaboration."
            text="These blocks can later connect to publications, faculty profiles, grants, and partner projects."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { icon: Microscope, title: "Responsible AI and Data" },
              { icon: Network, title: "Sustainable Communities" },
              { icon: Newspaper, title: "Public Policy and Enterprise" },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-lg border border-[var(--line)] p-6">
                  <Icon size={22} className="text-[var(--brand-red)]" />
                  <h2 className="mt-5 text-lg font-semibold text-[var(--ink)]">{item.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">Faculty, students, and external partners work on applied research with public value.</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="border-t border-[var(--line)] bg-[var(--soft)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeader eyebrow="News" title="Research and university updates" />
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {news.map((item) => (
              <article key={item.title} className="rounded-lg border border-[var(--line)] bg-white p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-red)]">{item.category}</p>
                <h2 className="mt-3 font-semibold text-[var(--ink)]">{item.title}</h2>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
