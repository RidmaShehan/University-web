import { FilePlus2 } from "lucide-react";
import { AdminButton, AdminShell } from "@/components/admin-shell";

const pages = [
  { title: "Home", path: "/", owner: "Marketing", status: "Published" },
  { title: "About Us", path: "/about", owner: "Registry", status: "Published" },
  { title: "Programs", path: "/programs", owner: "Academic Office", status: "Published" },
  { title: "Events", path: "/events", owner: "Student Recruitment", status: "Published" },
  { title: "Contact", path: "/contact", owner: "Admissions", status: "Published" },
];

export default function AdminPagesPage() {
  return (
    <AdminShell
      title="Pages"
      activeHref="/admin/pages"
      actions={<AdminButton><FilePlus2 size={16} />Create page</AdminButton>}
    >
      <section className="rounded-lg border border-[var(--line)] bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="bg-[var(--soft)] text-xs uppercase tracking-[0.12em] text-[var(--muted)]">
              <tr>
                <th className="px-5 py-3">Page</th>
                <th className="px-5 py-3">Path</th>
                <th className="px-5 py-3">Owner</th>
                <th className="px-5 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {pages.map((page) => (
                <tr key={page.path}>
                  <td className="px-5 py-4 font-semibold text-[var(--ink)]">{page.title}</td>
                  <td className="px-5 py-4 text-[var(--muted)]">{page.path}</td>
                  <td className="px-5 py-4 text-[var(--muted)]">{page.owner}</td>
                  <td className="px-5 py-4"><span className="rounded-full bg-[#edf8f3] px-3 py-1 text-xs font-semibold text-[#0a7c50]">{page.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AdminShell>
  );
}
