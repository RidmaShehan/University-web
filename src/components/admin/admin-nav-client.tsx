"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { adminNav } from "@/lib/admin-nav";
import { hasPermission } from "@/lib/permissions";

export function AdminHeaderMobile({ 
  user, 
  activeHref, 
  title 
}: { 
  user: any; 
  activeHref: string; 
  title: string;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Top Sticky Bar */}
      <header className="sticky top-0 z-40 border-b border-gray-200 bg-white h-16 flex items-center justify-between px-4 lg:hidden shrink-0">
        <button 
          onClick={() => setIsOpen(true)}
          className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
          title="Open Menu"
        >
          <Menu size={20} />
        </button>
        
        <div className="flex-1 text-center px-4">
          <h1 className="text-xs font-bold text-gray-800 tracking-tight uppercase truncate">{title}</h1>
        </div>

        <div className="size-8 rounded-full bg-gray-100 overflow-hidden border border-gray-250 flex-shrink-0">
          <img src="https://i.pravatar.cc/150?u=admin" alt="Admin avatar" className="w-full h-full object-cover" />
        </div>
      </header>

      {/* Slide-over Drawer Backdrop Overlay */}
      {isOpen && (
        <div 
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden animate-fade-in"
        />
      )}

      {/* Mobile Drawer Slide Panel */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-[#105e8a] flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-4 flex items-center justify-between border-b border-[#256c96] bg-[#0c4e75]">
          <Link href="/admin" className="flex items-center gap-2 bg-white text-[#105e8a] px-3 py-1.5 rounded font-bold text-sm">
            <span className="flex size-5 items-center justify-center rounded bg-[#105e8a] text-white text-[10px]">TS</span>
            <span>TSHE Admin</span>
          </Link>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 text-[#a8cde3] hover:text-white rounded-md hover:bg-[#1a6691] transition-colors"
            title="Close Menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {adminNav.map((item) => {
            if (item.section && !hasPermission(user, item.section as any, "read")) {
              return null;
            }

            const Icon = item.icon;
            const isActive = activeHref.startsWith(item.href) && (item.href !== "/admin" || activeHref === "/admin");
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-[#256c96] text-white shadow-sm"
                    : "text-[#a8cde3] hover:bg-[#1a6691] hover:text-white",
                )}
              >
                <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[#256c96] bg-[#0c4e75]">
          <Link href="/admin/login" className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-[#a8cde3] hover:text-white transition">
            <LogOut size={18} />
            Sign Out
          </Link>
        </div>
      </aside>
    </>
  );
}
