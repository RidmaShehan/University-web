import { CheckCircle2, FileCheck2, GraduationCap, Plane } from "lucide-react";
import { PublicShell } from "@/components/site-shell";
import { ButtonLink, PageHero, SectionHeader } from "@/components/ui";

const steps = [
  "Choose your program and intake",
  "Submit academic documents",
  "Complete admissions interview if required",
  "Receive offer, scholarship review, and visa guidance",
];

export default function AdmissionsPage() {
  return (
    <PublicShell>
      <PageHero
        eyebrow="Admissions"
        title="A clear application path for local and international students."
        text="The admissions journey is built to reduce confusion: program matching, scholarship guidance, document review, and advisor support in one flow."
      />
      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <SectionHeader
            eyebrow="How to apply"
            title="Simple steps, supported by real advisors."
            text="This page gives the university a dedicated admissions pathway instead of forcing every applicant through a generic contact page."
          />
          <div className="grid gap-4">
            {steps.map((step, index) => (
              <article key={step} className="flex gap-4 rounded-lg border border-[var(--line)] p-5">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-md bg-[var(--brand-blue)] font-semibold text-white">{index + 1}</span>
                <div>
                  <h2 className="font-semibold text-[var(--ink)]">{step}</h2>
                  <p className="mt-2 text-sm text-[var(--muted)]">Admissions staff can track this stage inside the CRM inquiry pipeline.</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="border-y border-[var(--line)] bg-[var(--soft)] py-16">
        <div className="mx-auto grid max-w-7xl gap-4 px-4 sm:px-6 md:grid-cols-3 lg:px-8">
          {[
            { icon: GraduationCap, title: "Entry requirements" },
            { icon: FileCheck2, title: "Scholarship review" },
            { icon: Plane, title: "International support" },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <article key={item.title} className="rounded-lg border border-[var(--line)] bg-white p-5">
                <Icon size={22} className="text-[var(--brand-red)]" />
                <h2 className="mt-4 font-semibold text-[var(--ink)]">{item.title}</h2>
                <p className="mt-2 flex gap-2 text-sm text-[var(--muted)]"><CheckCircle2 size={16} />Ready for CMS-managed detail blocks.</p>
              </article>
            );
          })}
        </div>
      </section>
      <section className="bg-white py-16 text-center">
        <ButtonLink href="/contact">Start an application inquiry</ButtonLink>
      </section>
    </PublicShell>
  );
}
