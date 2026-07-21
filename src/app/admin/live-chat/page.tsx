import { MessageSquarePlus, Radio } from "lucide-react";
import { AdminButton, AdminShell } from "@/components/admin-shell";

const messages = [
  { visitor: "Visitor 42A", page: "/programs/bsc-computer-science", status: "Waiting for advisor" },
  { visitor: "Visitor 19C", page: "/contact", status: "Assigned to Maya Chen" },
  { visitor: "Visitor 88K", page: "/events/international-open-day", status: "Saved as inquiry" },
];

export default function AdminLiveChatPage() {
  return (
    <AdminShell
      title="Live chat"
      activeHref="/admin/live-chat"
      actions={<AdminButton><MessageSquarePlus size={16} />New team note</AdminButton>}
    >
      <section className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-lg border border-[var(--line)] bg-white p-5">
          <h2 className="font-semibold text-[var(--ink)]">Staff inbox</h2>
          <div className="mt-5 space-y-3">
            {messages.map((message) => (
              <article key={message.visitor} className="rounded-md border border-[var(--line)] p-4">
                <p className="flex items-center gap-2 font-semibold text-[var(--ink)]"><Radio size={15} className="text-[var(--brand-red)]" />{message.visitor}</p>
                <p className="mt-2 text-sm text-[var(--muted)]">{message.page}</p>
                <p className="mt-2 text-sm font-semibold text-[var(--brand-blue)]">{message.status}</p>
              </article>
            ))}
          </div>
        </div>
        <div className="rounded-lg border border-[var(--line)] bg-white p-5">
          <h2 className="font-semibold text-[var(--ink)]">Architecture status</h2>
          <div className="mt-5 grid gap-3 text-sm text-[var(--muted)]">
            <p className="rounded-md bg-[var(--soft)] p-4">Website chat widget subscribes to visitor channel.</p>
            <p className="rounded-md bg-[var(--soft)] p-4">Next.js API routes save messages and trigger Pusher events.</p>
            <p className="rounded-md bg-[var(--soft)] p-4">Staff can convert visitor transcripts into CRM inquiries.</p>
          </div>
        </div>
      </section>
    </AdminShell>
  );
}
