import { ProgramFilter } from "@/components/program-filter";
import { PublicShell } from "@/components/site-shell";
import Link from "next/link";
import { Suspense } from "react";

import { prisma } from "@/lib/prisma";

export default async function ProgramsPage() {
  const programs = await prisma.program.findMany({
    where: { status: 'PUBLISHED' },
    include: { department: true }
  });

  return (
    <PublicShell>
      <div className="bg-white py-12 border-b border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-4 flex gap-2">
            <Link href="/" className="hover:text-[var(--ink)]">HOME</Link>
            <span>/</span>
            <span className="text-[var(--brand-blue)]">PROGRAMS</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--brand-blue)]">
            Academic Programs
          </h1>
          <p className="mt-4 text-[var(--muted)] max-w-3xl text-sm md:text-base leading-relaxed">
            Discover our world-class undergraduate and postgraduate programs. We offer diverse learning paths designed to equip you with the skills needed for global leadership in the 21st century.
          </p>
        </div>
      </div>
      
      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Suspense fallback={<div className="text-center py-10 text-[var(--muted)]">Loading programs directory...</div>}>
            <ProgramFilter initialPrograms={programs} />
          </Suspense>
        </div>
      </section>

      <section className="bg-[var(--soft)] py-16 border-t border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--brand-blue)]">Still not sure which program is right for you?</h2>
              <p className="mt-2 text-sm text-[var(--muted)] max-w-xl">
                Our academic advisors are here to help you navigate your choices and find the perfect path for your career goals.
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/advising" className="border border-[var(--brand-blue)] text-[var(--brand-blue)] px-6 py-2.5 rounded text-sm font-bold hover:bg-[var(--brand-blue)] hover:text-white transition-colors bg-white">
                Talk to an Advisor
              </Link>
              <Link href="/contact" className="bg-[var(--brand-red)] text-white px-6 py-2.5 rounded text-sm font-bold hover:bg-red-700 transition-colors flex items-center gap-2">
                Request Information <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
