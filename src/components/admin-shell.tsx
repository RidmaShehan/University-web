import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { hasPermission } from "@/lib/permissions";
import {
  Building2,
  CalendarDays,
  LayoutDashboard,
  Settings2,
  UsersRound,
  BookOpen,
  Image as ImageIcon,
  Languages,
  LogOut,
  Search
} from "lucide-react";
import { cn } from "@/lib/utils";
import { AdminHeaderMobile } from "@/components/admin/admin-nav-client";
import { AdminHeaderClient } from "@/components/admin/admin-header-client";
import { adminNav } from "@/lib/admin-nav";

export async function AdminShell({
  title,
  eyebrow,
  activeHref,
  actions,
  children,
}: {
  title: string;
  eyebrow?: string;
  activeHref: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  return (
    <main className="min-h-screen bg-[#f8f9fc] flex font-sans">
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 bg-[#105e8a] flex-col lg:flex z-50">
        <div className="p-6">
          <Link href="/admin" className="flex items-center gap-3 bg-white text-[#105e8a] px-3 py-2 rounded font-bold">
            <span className="flex size-6 items-center justify-center rounded bg-[#105e8a] text-white text-xs">TS</span>
            <span className="text-base tracking-tight">TSHE Admin</span>
          </Link>
        </div>
        <nav className="flex-1 px-4 space-y-1 overflow-y-auto">
          {adminNav.map((item) => {
            // Check read permission for sections
            if (item.section && !hasPermission(user, item.section as any, "read")) {
              return null;
            }

            const Icon = item.icon;
            const isActive = activeHref.startsWith(item.href) && (item.href !== "/admin" || activeHref === "/admin");
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-[#256c96] text-white"
                    : "text-[#a8cde3] hover:bg-[#1a6691] hover:text-white",
                )}
              >
                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-[#256c96]">
          <Link href="/admin/login" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#a8cde3] hover:text-white transition">
            <LogOut size={18} />
            Sign Out
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        {/* Mobile Header (Rendered on tablet and mobile viewports) */}
        <AdminHeaderMobile 
          user={user} 
          activeHref={activeHref} 
          title={title} 
        />

        {/* Top Header (Rendered on desktop viewports) */}
        <header className="sticky top-0 z-30 border-b border-[#e5e7eb] bg-white h-20 hidden lg:flex items-center justify-between px-8">
          <div className="flex-1 flex items-center">
            <div className="hidden lg:block w-48 border-r border-[#e5e7eb] pr-6 mr-6">
              {eyebrow && <p className="text-xs font-bold text-[#105e8a] leading-tight mb-0.5">{eyebrow}</p>}
              <h1 className="text-sm font-semibold text-[#1f2937] leading-tight">{title}</h1>
            </div>
            
            <div className="flex-1 max-w-xl relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search programs, events, or media..." 
                className="w-full bg-[#f3f4f6] border-none rounded-md py-2 pl-9 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20"
              />
            </div>
          </div>
          
          <AdminHeaderClient user={user} />
        </header>

        {/* Page Content */}
        <div className="flex-1 p-4 sm:p-8">
          {actions && (
            <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">{title}</h1>
              <div className="flex flex-wrap gap-2.5">{actions}</div>
            </div>
          )}
          {children}
        </div>
        
        {/* Footer */}
        <footer className="border-t border-[#e5e7eb] py-4 px-8 text-center bg-white mt-auto">
          <p className="text-xs text-gray-500">
             © 2026 TSHE Campus Administration Panel. All Rights Reserved. | System Version 2.4.0-stable
          </p>
        </footer>
      </div>
    </main>
  );
}

export function AdminButton({
  children,
  variant = "primary",
  className,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "outline";
  className?: string;
}) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex h-9 items-center gap-2 rounded px-4 text-sm font-semibold transition-colors",
        variant === "primary"
          ? "bg-[#ef4444] hover:bg-[#dc2626] text-white"
          : variant === "outline"
          ? "border border-gray-300 bg-white text-gray-700 hover:bg-gray-50"
          : "bg-gray-100 hover:bg-gray-200 text-gray-800",
        className
      )}
    >
      {children}
    </button>
  );
}
