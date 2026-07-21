"use client";

import Link from "next/link";
import { MessageCircle, Search, ShieldCheck, Menu, X, ChevronDown, ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { navItems } from "@/lib/data";
import { cn } from "@/lib/utils";
import { useSettings } from "@/components/providers";
import { ButtonLink } from "@/components/ui";
import { FadeIn } from "@/components/motion";
import { useState, useEffect } from "react";
import { getDepartmentsForNav, universalSearch } from "@/app/actions/programActions";

export function Header() {
  const settings = useSettings();
  const [departments, setDepartments] = useState<{ id: string; name: string; slug: string }[]>([]);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<{ programs: any[]; events: any[] }>({ programs: [], events: [] });
  const [isSearching, setIsSearching] = useState(false);

  useEffect(() => {
    getDepartmentsForNav().then((depts) => {
      if (depts) setDepartments(depts);
    });
  }, []);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[var(--brand-blue)] py-2 text-xs font-medium text-white hidden sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6">
            {/* Language Selector Dropdown */}
            <div className="flex items-center gap-1 relative border-r border-blue-400 pr-4 py-0.5">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-blue-200"><circle cx="12" cy="12" r="10"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/><path d="M2 12h20"/></svg>
              <select
                value={settings.locale}
                onChange={(e) => {
                  const newLang = e.target.value;
                  document.cookie = `lang=${newLang}; path=/; max-age=31536000`;
                  window.location.reload();
                }}
                className="bg-transparent border-none text-white font-semibold focus:outline-none cursor-pointer text-xs pr-1"
              >
                <option value="en" className="text-gray-900">EN</option>
                <option value="es" className="text-gray-900">ES</option>
                <option value="fr" className="text-gray-900">FR</option>
              </select>
            </div>
            
            <Link href="/admissions" className="hover:text-blue-200 transition-colors">
              {settings.t("nav.admissions", "Admissions")}
            </Link>
            <Link href="/student-portal" className="hover:text-blue-200 transition-colors">Student Portal</Link>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/login" className="hover:text-blue-200 transition-colors">Login</Link>
            {settings.applyEnabled !== false && (
              <Link href={settings.applyUrl || "/apply"} className="text-white bg-[var(--brand-red)] px-4 py-1 font-semibold hover:bg-red-700 transition-colors rounded-sm">
                {settings.t("btn.apply", "Apply Now")}
              </Link>
            )}
          </div>
        </div>
      </div>

      {/* Main Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="sticky top-0 z-40 bg-white border-b border-[var(--line)]"
      >
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center">
            {/* Hamburger Trigger button */}
            <button 
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden p-2 -ml-2 mr-2 text-[var(--ink)] hover:bg-[var(--soft)] rounded-md transition-colors focus:outline-none"
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>

            <Link href="/" className="flex items-center gap-3 group" aria-label={`${settings.name} home`}>
              <span className="flex size-10 items-center justify-center rounded-full bg-[var(--ink)] text-white transition-transform group-hover:scale-105">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </span>
              <span className="hidden leading-tight sm:block">
                <span className="block text-xl font-bold tracking-tight text-[var(--ink)]">{settings.shortName} Campus</span>
              </span>
            </Link>
          </div>
          <nav className="hidden items-center gap-8 lg:flex">
            {/* Hover dropdown for Programs */}
            <div 
              className="relative py-4"
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={() => setIsHovered(false)}
            >
              <Link href="/programs" className="text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand-blue)] flex items-center gap-1">
                {settings.t("nav.programs", "Programs")}
                <svg className={`w-3.5 h-3.5 text-gray-400 transition-transform duration-200 ${isHovered ? 'rotate-185 text-[var(--brand-blue)]' : ''}`} xmlns="http://www.w3.org/2500/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </Link>
              
              {isHovered && departments.length > 0 && (
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 w-64 bg-white border border-[var(--line)] rounded-xl shadow-xl overflow-hidden py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                  <div className="px-4 py-1.5 text-[10px] font-extrabold text-[var(--muted)] uppercase tracking-wider border-b border-[var(--line)] mb-1">
                    Departments
                  </div>
                  {departments.map((dept) => (
                    <Link 
                      key={dept.id} 
                      href={`/programs?dept=${dept.id}`} 
                      className="block px-4 py-2 text-xs font-semibold text-[var(--ink)] hover:bg-[var(--soft)] hover:text-[var(--brand-blue)] transition-colors"
                      onClick={() => setIsHovered(false)}
                    >
                      {dept.name}
                    </Link>
                  ))}
                  <div className="border-t border-[var(--line)] mt-1 pt-1">
                    <Link 
                      href="/programs" 
                      className="block px-4 py-2 text-xs font-bold text-[var(--brand-blue)] hover:bg-[var(--soft)] transition-colors"
                      onClick={() => setIsHovered(false)}
                    >
                      All Programs →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/about" className="text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand-red)]">
              {settings.t("nav.about", "About Us")}
            </Link>
            <Link href="/events" className="text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand-red)]">
              {settings.t("nav.events", "Events")}
            </Link>
            <Link href="/contact" className="text-sm font-semibold text-[var(--ink)] transition-colors hover:text-[var(--brand-red)]">
              {settings.t("nav.contact", "Contact")}
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-[var(--ink)] transition-colors hover:text-[var(--brand-blue)] animate-fade-in" 
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            {settings.applyEnabled !== false && (
              <Link href={settings.applyUrl || "/apply"} className="hidden sm:inline-flex bg-[var(--brand-red)] text-white px-6 py-2 text-sm font-bold hover:bg-red-700 transition-colors rounded-sm shadow-sm">
                {settings.t("btn.apply", "Apply")}
              </Link>
            )}
          </div>
        </div>
        
        {/* Slide-over Mobile/Tablet Drawer Backdrop */}
        {isMobileMenuOpen && (
          <div 
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity"
          />
        )}

        {/* Mobile Drawer Side Panel */}
        <aside className={cn(
          "fixed inset-y-0 left-0 z-50 w-72 bg-white flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden shadow-2xl",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}>
          {/* Drawer Header */}
          <div className="p-4 flex items-center justify-between border-b border-[var(--line)] bg-[var(--soft)] shrink-0">
            <Link href="/" className="flex items-center gap-2 group" onClick={() => setIsMobileMenuOpen(false)}>
              <span className="flex size-8 items-center justify-center rounded-full bg-[var(--ink)] text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
              </span>
              <span className="font-bold text-sm text-[var(--ink)]">{settings.shortName} Campus</span>
            </Link>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="p-1.5 text-[var(--muted)] hover:text-[var(--ink)] rounded-md hover:bg-gray-150 transition-colors"
              aria-label="Close menu"
            >
              <X size={20} />
            </button>
          </div>

          {/* Drawer Links */}
          <nav className="flex-1 px-4 py-6 space-y-4 overflow-y-auto">
            {navItems.map((item) => {
              let key = `nav.${item.label.toLowerCase()}`;
              if (item.label === "About Us" || item.label === "About") key = "nav.about";
              
              return (
                <div key={item.href} className="space-y-1">
                  {item.label === "Programs" ? (
                    <div className="space-y-2">
                      <Link
                        href="/programs"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-sm font-bold text-[var(--ink)] hover:text-[var(--brand-blue)] transition-colors"
                      >
                        {settings.t(key, item.label)}
                      </Link>
                      <div className="pl-4 border-l border-[var(--line)] space-y-2">
                        {departments.map((dept) => (
                          <Link 
                            key={dept.id} 
                            href={`/programs?dept=${dept.id}`} 
                            className="block text-xs font-semibold text-[var(--muted)] hover:text-[var(--brand-blue)] transition-colors"
                            onClick={() => setIsMobileMenuOpen(false)}
                          >
                            {dept.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-sm font-bold text-[var(--ink)] hover:text-[var(--brand-blue)] transition-colors"
                    >
                      {settings.t(key, item.label)}
                    </Link>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Drawer Footer Actions */}
          <div className="p-4 border-t border-[var(--line)] bg-[var(--soft)] space-y-4 shrink-0">
            {/* Language Selector inside Drawer */}
            <div>
              <label className="block text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-1.5">Language</label>
              <div className="relative">
                <select
                  value={settings.locale}
                  onChange={(e) => {
                    const newLang = e.target.value;
                    document.cookie = `lang=${newLang}; path=/; max-age=31536000`;
                    window.location.reload();
                  }}
                  className="w-full bg-white border border-[var(--line)] rounded-md py-2 pl-3 pr-10 text-xs font-bold text-[var(--ink)] focus:outline-none focus:border-[var(--brand-blue)] cursor-pointer"
                >
                  <option value="en">English (EN)</option>
                  <option value="es">Español (ES)</option>
                  <option value="fr">Français (FR)</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
              </div>
            </div>

            {settings.applyEnabled !== false && (
              <Link 
                href={settings.applyUrl || "/apply"} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-center w-full bg-[var(--brand-red)] text-white py-3 rounded-md text-xs font-extrabold hover:bg-red-700 transition-colors shadow-sm"
              >
                {settings.t("btn.apply", "Apply Now")}
              </Link>
            )}
          </div>
        </aside>

        {/* Universal Search Modal Overlay */}
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-start justify-center pt-24 px-4 animate-in fade-in duration-200">
            <div 
              className="fixed inset-0" 
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
                setSearchResults({ programs: [], events: [] });
              }}
            />
            
            <div className="relative w-full max-w-2xl bg-white border border-[var(--line)] rounded-2xl shadow-[0_32px_64px_rgba(0,0,0,0.18)] overflow-hidden flex flex-col max-h-[80vh] z-10 animate-in slide-in-from-top-4 duration-300">
              {/* Search Input Box */}
              <div className="p-4 border-b border-[var(--line)] flex items-center gap-3">
                <Search className="text-[var(--brand-blue)] shrink-0" size={20} />
                <input 
                  type="text"
                  placeholder="Search programs, degree pathways, events..."
                  value={searchQuery}
                  onChange={async (e) => {
                    const val = e.target.value;
                    setSearchQuery(val);
                    if (val.trim().length > 1) {
                      setIsSearching(true);
                      const res = await universalSearch(val);
                      setSearchResults(res);
                      setIsSearching(false);
                    } else {
                      setSearchResults({ programs: [], events: [] });
                    }
                  }}
                  className="flex-1 bg-transparent text-sm text-[var(--ink)] placeholder-gray-400 outline-none h-8 font-medium"
                  autoFocus
                />
                <button 
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchQuery("");
                    setSearchResults({ programs: [], events: [] });
                  }}
                  className="p-1 hover:bg-gray-150 rounded text-gray-400 hover:text-gray-600 transition-colors"
                  title="Close search"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Results Output Pane */}
              <div className="flex-1 overflow-y-auto p-5 space-y-5 max-h-[50vh]">
                {isSearching && (
                  <div className="text-center py-8 text-xs text-[var(--muted)] font-semibold flex items-center justify-center gap-2">
                    <svg className="animate-spin h-4 w-4 text-[var(--brand-blue)]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Searching databases...</span>
                  </div>
                )}

                {!isSearching && searchQuery.trim().length <= 1 && (
                  <div className="text-center py-8 text-xs text-[var(--muted)]">
                    <p className="font-semibold text-gray-600">Start typing to search...</p>
                    <p className="mt-1 text-[10px]">Type at least 2 characters to search programs, events, and departments.</p>
                  </div>
                )}

                {!isSearching && searchQuery.trim().length > 1 && searchResults.programs.length === 0 && searchResults.events.length === 0 && (
                  <div className="text-center py-10 text-xs text-[var(--muted)]">
                    <p className="font-bold text-gray-800">No results matched "{searchQuery}"</p>
                    <p className="mt-1">Try checking your spelling or searching for another term.</p>
                  </div>
                )}

                {/* Programs List */}
                {searchResults.programs.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-extrabold text-[var(--brand-blue)] uppercase tracking-widest border-b border-[var(--line)] pb-1">
                      Academic Programs
                    </h4>
                    <div className="divide-y divide-gray-50">
                      {searchResults.programs.map((prog) => (
                        <Link 
                          key={prog.id} 
                          href={`/programs/${prog.slug}`}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="block py-2.5 px-3 hover:bg-[var(--soft)] rounded-lg transition-colors group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--brand-blue)] transition-colors">{prog.title}</span>
                            <span className="text-[9px] font-bold text-gray-500 bg-gray-100 border rounded px-1.5 py-0.5 uppercase tracking-wider">{prog.level}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Events List */}
                {searchResults.events.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-[10px] font-extrabold text-[var(--brand-blue)] uppercase tracking-widest border-b border-[var(--line)] pb-1">
                      Upcoming Events
                    </h4>
                    <div className="divide-y divide-gray-50">
                      {searchResults.events.map((evt) => (
                        <Link 
                          key={evt.id} 
                          href={`/events/${evt.slug}`}
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                          className="block py-2.5 px-3 hover:bg-[var(--soft)] rounded-lg transition-colors group"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-[var(--ink)] group-hover:text-[var(--brand-blue)] transition-colors">{evt.title}</span>
                            <span className="text-[9px] font-bold text-amber-700 bg-amber-50 border border-amber-100 rounded px-1.5 py-0.5 uppercase tracking-wider">{evt.type}</span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </motion.header>
    </>
  );
}

export function Footer() {
  const settings = useSettings();
  return (
    <footer className="bg-[var(--brand-blue)] text-white pb-6 pt-16">
      <FadeIn className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[2fr_1fr_1fr_2fr] lg:px-8">
        <div>
          <div className="flex items-center gap-3 mb-6">
            <span className="flex size-10 items-center justify-center rounded-full bg-white text-[var(--brand-blue)] transition-transform group-hover:scale-105">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
            </span>
            <span className="text-xl font-bold tracking-tight">{settings.shortName} Campus</span>
          </div>
          <p className="text-sm leading-relaxed text-blue-100 mb-8 max-w-sm">
            Leading international education with excellence in research and teaching since 1992. Empowering the next generation of global leaders.
          </p>
          <div className="flex gap-4 text-blue-100">
            <Link href="#" className="hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg></Link>
            <Link href="#" className="hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg></Link>
            <Link href="#" className="hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg></Link>
            <Link href="#" className="hover:text-white transition-colors"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg></Link>
          </div>
        </div>
        <div>
          <h3 className="text-sm font-bold text-white mb-6">Quick Links</h3>
          <ul className="space-y-4 text-sm text-blue-100">
            <li><Link href="#" className="hover:text-white transition-colors">University History</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Academic Calendar</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Research Ethics</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Careers at TSHE</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-white mb-6">Admissions</h3>
          <ul className="space-y-4 text-sm text-blue-100">
            <li><Link href="#" className="hover:text-white transition-colors">How to Apply</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Tuition & Fees</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">International Students</Link></li>
            <li><Link href="#" className="hover:text-white transition-colors">Scholarships</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-bold text-white mb-6">Stay Connected</h3>
          <p className="text-sm text-blue-100 mb-4 max-w-[280px]">
            Subscribe to our newsletter for campus news and event updates.
          </p>
          <div className="flex items-center">
            <input type="email" placeholder="Your email" className="bg-[#004e7c] border border-[#004e7c] text-white text-sm px-4 py-2.5 w-full outline-none focus:ring-1 focus:ring-white/20 placeholder:text-blue-200" />
            <button className="bg-[var(--brand-red)] hover:bg-red-700 transition-colors px-4 py-2.5 flex items-center justify-center font-bold text-sm">
              Join
            </button>
          </div>
        </div>
      </FadeIn>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-blue-200">
        <div className="flex flex-col md:flex-row gap-4 md:gap-8 items-center">
          <span>© 2026 {settings.name}. {settings.t("footer.rights", "All rights reserved.")}</span>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-white">Privacy Policy</Link>
            <Link href="#" className="hover:text-white">Accessibility</Link>
            <Link href="#" className="hover:text-white">Cookie Policy</Link>
          </div>
        </div>
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg> {settings.phone}</span>
          <span className="flex items-center gap-2"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg> {settings.address}</span>
        </div>
      </div>
    </footer>
  );
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className="fixed bottom-6 right-6 z-50 hidden md:block">
      {isOpen ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative"
        >
          <Link href="/contact" className="hover-lift block w-72 rounded-2xl border border-[var(--line)] glass-panel p-4 text-left shadow-[0_24px_60px_rgba(0,0,0,0.12)] pr-8">
            <div className="flex items-center gap-4">
              <span className="flex size-12 items-center justify-center rounded-xl bg-[var(--brand-blue)] text-white shadow-inner">
                <MessageCircle size={20} />
              </span>
              <div>
                <p className="text-sm font-bold tracking-tight text-[var(--ink)]">Admissions live chat</p>
                <p className="text-xs font-medium text-[var(--muted)]">Route visitors to advisors</p>
              </div>
            </div>
            <div className="mt-4 flex items-center gap-2 border-t border-[var(--line)] pt-4 text-xs font-semibold text-[var(--muted)]">
              <ShieldCheck size={16} className="text-[var(--brand-red)]" />
              Anonymous chat · Save as inquiry
            </div>
          </Link>
          
          <button 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setIsOpen(false);
            }}
            className="absolute top-3 right-3 p-1 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors focus:outline-none"
            aria-label="Minimize chat"
          >
            <X size={14} />
          </button>
        </motion.div>
      ) : (
        <motion.button
          onClick={() => setIsOpen(true)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex size-14 items-center justify-center rounded-full bg-[var(--brand-blue)] text-white shadow-2xl hover:bg-blue-800 transition-colors focus:outline-none relative group"
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
          <span className="absolute -top-0.5 -right-0.5 flex h-3.5 w-3.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--brand-red)] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[var(--brand-red)]"></span>
          </span>
          <span className="absolute right-full mr-3 top-1/2 -translate-y-1/2 px-3 py-1.5 rounded-lg bg-gray-900 text-white text-[10px] font-bold tracking-wide uppercase pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            Admissions Chat
          </span>
        </motion.button>
      )}
    </div>
  );
}

export function ScrollToTopButton() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-24 right-[26px] z-40 flex size-12 items-center justify-center rounded-full bg-white border border-[var(--line)] text-[var(--ink)] shadow-lg hover:text-[var(--brand-blue)] hover:shadow-xl transition-all duration-200 focus:outline-none"
          aria-label="Scroll to top"
        >
          <ArrowUp size={20} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

export function PublicShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <ChatWidget />
      <ScrollToTopButton />
      <Footer />
    </>
  );
}
