import { PublicShell } from "@/components/site-shell";
import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function DepartmentsPage() {
  const departments = await prisma.department.findMany({
    where: { status: 'ACTIVE' },
    include: {
      programs: {
        where: { status: 'PUBLISHED' }
      }
    },
    orderBy: { name: 'asc' }
  });

  return (
    <PublicShell>
      <div className="bg-white py-12 border-b border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-4 flex gap-2">
            <Link href="/" className="hover:text-[var(--ink)]">HOME</Link>
            <span>/</span>
            <span className="text-[var(--brand-blue)]">DEPARTMENTS</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--brand-blue)]">
            Our Departments
          </h1>
          <p className="mt-4 text-[var(--muted)] max-w-3xl text-sm md:text-base leading-relaxed">
            Explore our specialized schools and departments offering comprehensive programs in diverse fields.
          </p>
        </div>
      </div>
      
      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => (
              <div key={dept.id} className="bg-white border border-[var(--line)] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow flex flex-col">
                <div className="p-8 flex-1">
                  <h3 className="text-xl font-bold text-[var(--brand-blue)] mb-3">{dept.name}</h3>
                  <div className="mt-4">
                    <p className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2">Available Programs</p>
                    {dept.programs.length > 0 ? (
                      <ul className="space-y-2">
                        {dept.programs.map(program => (
                          <li key={program.id} className="text-sm text-[var(--ink)]">
                            <Link href={`/programs`} className="hover:text-[var(--brand-blue)] hover:underline flex items-start gap-2">
                              <span className="text-[var(--brand-blue)] mt-1">•</span>
                              {program.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-sm text-[var(--muted)] italic">No programs currently available.</p>
                    )}
                  </div>
                </div>
                <div className="p-4 border-t border-[var(--line)] bg-[var(--soft)]">
                  <Link href={`/programs`} className="text-sm font-bold text-[var(--brand-blue)] flex items-center gap-1 hover:gap-2 transition-all">
                    View all programs <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[var(--soft)] py-16 border-t border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-[var(--brand-blue)]">Need more information?</h2>
              <p className="mt-2 text-sm text-[var(--muted)] max-w-xl">
                Contact our admissions office to learn more about specific departments and the opportunities they offer.
              </p>
            </div>
            <div className="flex gap-4">
              <Link href="/contact" className="bg-[var(--brand-red)] text-white px-6 py-2.5 rounded text-sm font-bold hover:bg-red-700 transition-colors flex items-center gap-2">
                Contact Admissions <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
