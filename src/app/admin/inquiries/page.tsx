import { Download, UserPlus } from "lucide-react";
import { AdminButton, AdminShell } from "@/components/admin-shell";
import { inquiries } from "@/lib/data";

export default function AdminInquiriesPage() {
  return (
    <AdminShell
      title="Inquiries"
      activeHref="/admin/inquiries"
      actions={
        <>
          <AdminButton variant="secondary"><Download size={16} />Export</AdminButton>
          <AdminButton><UserPlus size={16} />Create seeker</AdminButton>
        </>
      }
    >
      <section className="rounded-lg border border-[var(--line)] bg-white p-5">
        <h2 className="font-semibold text-[var(--ink)]">Admissions pipeline</h2>
        <div className="mt-5 grid gap-4">
          {inquiries.map((inquiry) => (
            <article key={inquiry.name} className="grid gap-4 rounded-lg border border-[var(--line)] p-4 md:grid-cols-[1fr_1fr_0.7fr_0.7fr]">
              <div>
                <p className="font-semibold text-[var(--ink)]">{inquiry.name}</p>
                <p className="mt-1 text-sm text-[var(--muted)]">Prospective student</p>
              </div>
              <p className="text-sm text-[var(--muted)]">{inquiry.program}</p>
              <p className="text-sm font-semibold text-[var(--brand-blue)]">{inquiry.status}</p>
              <p className="text-sm text-[var(--muted)]">{inquiry.advisor}</p>
            </article>
          ))}
        </div>
      </section>
    </AdminShell>
  );
}
