import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, MapPin, ChevronRight, User, Mail, Link as LinkIcon } from "lucide-react";
import Link from "next/link";
import { PublicShell } from "@/components/site-shell";

export default function EventDetailPage() {
  return (
    <PublicShell>
      {/* Top Banner */}
      <div className="bg-[var(--soft)] border-b border-[var(--line)] py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
            <ChevronRight size={12} />
            <Link href="/events" className="hover:text-[var(--ink)]">Events</Link>
            <ChevronRight size={12} />
            <span className="text-[var(--brand-blue)]">International Symposium</span>
          </div>
          
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-[var(--brand-blue)] max-w-4xl mb-8">
            International Symposium on Sustainable Engineering & Future Technologies
          </h1>
          
          <div className="flex flex-wrap items-center gap-6 border-t border-[var(--line)] pt-6">
            <div className="flex items-center gap-2 text-sm text-[var(--ink)] font-semibold">
              <CalendarDays size={16} className="text-[var(--brand-red)]" />
              October 15-16, 2024
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--ink)] font-semibold">
              <Clock size={16} className="text-[var(--brand-red)]" />
              09:00 AM - 05:00 PM
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--ink)] font-semibold">
              <MapPin size={16} className="text-[var(--brand-red)]" />
              Main Auditorium, TSHE Campus
            </div>
          </div>
        </div>
      </div>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_340px] gap-12">
            <div>
              {/* Event Overview */}
              <div className="mb-16">
                <h2 className="text-2xl font-bold text-[var(--brand-blue)] mb-6">Event Overview</h2>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                  Join leading researchers, industry experts, and policymakers for a two-day symposium exploring the cutting-edge of sustainable engineering. This event will feature keynote presentations, panel discussions, and interactive workshops focused on developing technological solutions for a greener future.
                </p>
                <p className="text-sm text-[var(--muted)] leading-relaxed">
                  Key topics include renewable energy systems, circular economy design, sustainable urban infrastructure, and the role of artificial intelligence in environmental monitoring. Don't miss this opportunity to connect with pioneers in the field and contribute to the dialogue on sustainable development.
                </p>
              </div>

              {/* Event Gallery */}
              <div className="mb-16">
                <h2 className="text-2xl font-bold text-[var(--brand-blue)] mb-6">Event Gallery</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-lg overflow-hidden h-48">
                    <img src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Audience" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="rounded-lg overflow-hidden h-48">
                    <img src="https://images.unsplash.com/photo-1475721025505-1112afab0543?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Speaker" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="rounded-lg overflow-hidden h-48">
                    <img src="https://images.unsplash.com/photo-1591115765373-5207764f72e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Networking" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div className="rounded-lg overflow-hidden h-48">
                    <img src="https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Panel" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                </div>
              </div>

              {/* Register Form */}
              <div className="mb-16 bg-[var(--soft)] p-8 rounded-xl border border-[var(--line)]">
                <h2 className="text-2xl font-bold text-[var(--brand-blue)] mb-6">Register Your Attendance</h2>
                <form className="grid gap-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <input className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="Full Name *" />
                    <input className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="Email Address *" />
                  </div>
                  <input className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="Organization / School *" />
                  <textarea className="w-full min-h-32 rounded border border-[var(--line)] p-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="Any additional requirements? (Dietary, Accessibility, etc.)" />
                  <button
                    type="button"
                    className="w-fit h-12 rounded bg-[var(--brand-blue)] px-8 text-sm font-bold text-white transition hover:bg-blue-800 mt-2"
                  >
                    Submit Registration
                  </button>
                </form>
              </div>

              {/* Related Events */}
              <div>
                <h2 className="text-2xl font-bold text-[var(--brand-blue)] mb-6">More at TSHE Campus</h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="border border-[var(--line)] rounded-lg p-5 flex flex-col hover:border-[var(--brand-blue)] transition-colors cursor-pointer">
                    <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-2">NOV 12, 2024</div>
                    <h3 className="font-bold text-[var(--ink)] mb-4">Tech Innovation Summit 2024</h3>
                    <div className="text-[10px] font-bold text-[var(--brand-blue)] flex items-center gap-1 mt-auto">
                      View Event <ChevronRight size={12} />
                    </div>
                  </div>
                  <div className="border border-[var(--line)] rounded-lg p-5 flex flex-col hover:border-[var(--brand-blue)] transition-colors cursor-pointer">
                    <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-2">DEC 05, 2024</div>
                    <h3 className="font-bold text-[var(--ink)] mb-4">Global Health Conference</h3>
                    <div className="text-[10px] font-bold text-[var(--brand-blue)] flex items-center gap-1 mt-auto">
                      View Event <ChevronRight size={12} />
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Join Box */}
              <div className="border border-[var(--line)] rounded-xl p-6 bg-white shadow-sm">
                <h3 className="font-bold text-[var(--ink)] text-lg mb-6">Join the Symposium</h3>
                
                <div className="space-y-4 mb-6">
                  <div>
                    <p className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-1">EVENT TYPE</p>
                    <p className="text-sm font-semibold text-[var(--ink)]">Academic Conference</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-1">TARGET AUDIENCE</p>
                    <p className="text-sm font-semibold text-[var(--ink)]">Researchers, Students, Industry</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-1">COST</p>
                    <p className="text-sm font-semibold text-[var(--ink)]">Free for Students / $150 General</p>
                  </div>
                </div>
                
                <div className="bg-red-50 text-[var(--brand-red)] rounded p-3 text-xs font-bold flex justify-between items-center">
                  <span>Registration Closes</span>
                  <span>OCT 10, 2024</span>
                </div>
              </div>

              {/* Organizer */}
              <div className="border border-[var(--line)] bg-[var(--soft)] rounded-xl p-6">
                <h3 className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-4">EVENT ORGANIZER</h3>
                <div className="flex items-center gap-4 mb-5">
                  <div className="w-12 h-12 rounded-full overflow-hidden">
                    <img src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Michael Chang" className="w-full h-full object-cover" loading="lazy" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[var(--ink)] leading-tight">Dr. Michael Chang</p>
                    <p className="text-[10px] font-medium text-[var(--muted)] mt-1">Head of Sustainable Engineering</p>
                  </div>
                </div>
                <div className="space-y-3 text-xs">
                  <a href="mailto:m.chang@tshe-campus.edu" className="flex items-center gap-2 font-semibold text-[var(--brand-blue)] hover:underline">
                    <Mail size={14} /> m.chang@tshe-campus.edu
                  </a>
                  <a href="#" className="flex items-center gap-2 font-semibold text-[var(--brand-blue)] hover:underline">
                    <LinkIcon size={14} /> Connect on LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
