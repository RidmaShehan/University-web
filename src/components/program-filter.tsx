"use client";

import { useState, useEffect } from "react";
import { ChevronDown, Search, X, BookOpen, Clock, Globe, Coins } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useSettings } from "@/components/providers";

export function ProgramFilter({ initialPrograms }: { initialPrograms: any[] }) {
  const settings = useSettings();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDept, setSelectedDept] = useState("all");
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [sortBy, setSortBy] = useState("added");

  const searchParams = useSearchParams();

  // Synchronize department filter when coming from header dropdown links
  useEffect(() => {
    const deptParam = searchParams.get("dept") || "all";
    setSelectedDept(deptParam);
  }, [searchParams]);

  if (initialPrograms.length === 0) {
    return (
      <div className="text-center py-20 bg-[var(--soft)] rounded-xl border border-[var(--line)]">
        <h3 className="text-xl font-bold text-[var(--ink)] mb-2">No Programs Available</h3>
        <p className="text-[var(--muted)]">There are no academic programs currently published.</p>
      </div>
    );
  }

  // Dynamically extract unique departments from list of programs
  const departmentsMap = new Map<string, string>();
  initialPrograms.forEach(p => {
    if (p.department) {
      departmentsMap.set(p.department.id, p.department.name);
    }
  });
  const departmentsList = Array.from(departmentsMap.entries()).map(([id, name]) => ({ id, name }));

  // Dynamically extract unique degree levels
  const levelsList = Array.from(new Set(initialPrograms.map(p => p.level).filter(Boolean)));

  // Filter programs based on selected filters
  const filteredPrograms = initialPrograms.filter((program) => {
    // 1. Search Query
    if (searchQuery.trim().length > 0) {
      const q = searchQuery.toLowerCase();
      const titleMatch = program.title.toLowerCase().includes(q);
      const summaryMatch = program.summary?.toLowerCase().includes(q) || false;
      const descMatch = program.description?.toLowerCase().includes(q) || false;
      const codeMatch = program.internalId?.toLowerCase().includes(q) || false;

      if (!titleMatch && !summaryMatch && !descMatch && !codeMatch) {
        return false;
      }
    }

    // 2. Department
    if (selectedDept !== "all" && program.departmentId !== selectedDept) {
      return false;
    }

    // 3. Level
    if (selectedLevel !== "all" && program.level !== selectedLevel) {
      return false;
    }

    return true;
  });

  // Sort programs
  const sortedPrograms = [...filteredPrograms].sort((a, b) => {
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }
    // Default: recently added (newer createdAt first)
    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
  });

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedDept("all");
    setSelectedLevel("all");
    setSortBy("added");
  };

  return (
    <div className="space-y-6">
      {/* Search and Filters Bar */}
      <div className="flex flex-col lg:flex-row gap-3">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-[var(--muted)]">
            <Search size={16} />
          </div>
          <input 
            type="text" 
            placeholder="Search programs by title, key skill or description..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 pl-9 pr-3 rounded border border-[var(--line)] bg-[var(--soft)] text-sm focus:outline-none focus:border-[var(--brand-blue)]"
          />
        </div>
        
        <div className="flex flex-wrap gap-3">
          {/* Department Select */}
          <div className="relative">
            <select 
              value={selectedDept}
              onChange={(e) => setSelectedDept(e.target.value)}
              className="h-11 pl-3 pr-8 rounded border border-[var(--line)] bg-[var(--soft)] text-sm appearance-none focus:outline-none focus:border-[var(--brand-blue)] min-w-[170px]"
            >
              <option value="all">All Departments</option>
              {departmentsList.map(dept => (
                <option key={dept.id} value={dept.id}>{dept.name}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
          </div>

          {/* Level Select */}
          <div className="relative">
            <select 
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="h-11 pl-3 pr-8 rounded border border-[var(--line)] bg-[var(--soft)] text-sm appearance-none focus:outline-none focus:border-[var(--brand-blue)] min-w-[150px]"
            >
              <option value="all">All Levels</option>
              {levelsList.map(lvl => (
                <option key={lvl} value={lvl}>{lvl}</option>
              ))}
            </select>
            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted)] pointer-events-none" />
          </div>

          <button 
            onClick={handleClearFilters}
            className="h-11 px-4 flex items-center gap-1.5 text-sm text-[var(--muted)] hover:text-[var(--ink)] transition-colors border border-[var(--line)] rounded hover:bg-gray-50"
          >
            <X size={14} /> Clear
          </button>
        </div>
      </div>

      {/* Results Header */}
      <div className="flex justify-between items-center py-4 border-b border-[var(--line)]">
        <div className="flex items-center gap-2 text-sm text-[var(--muted)]">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>
          <span>Showing <span className="font-bold text-[var(--ink)]">{sortedPrograms.length}</span> of {initialPrograms.length} programs</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <span className="text-[var(--muted)] uppercase text-[10px] font-bold tracking-wider">SORT BY:</span>
          <div className="relative">
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="pl-2 pr-6 py-1 bg-transparent text-sm font-semibold text-[var(--ink)] appearance-none cursor-pointer outline-none"
            >
              <option value="added">Recently Added</option>
              <option value="title">Alphabetical (A-Z)</option>
            </select>
            <ChevronDown size={14} className="absolute right-0 top-1/2 -translate-y-1/2 text-[var(--ink)] pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Grid */}
      {sortedPrograms.length === 0 ? (
        <div className="text-center py-16 bg-[var(--soft)] rounded-xl border border-[var(--line)]">
          <h4 className="text-sm font-bold text-[var(--ink)] mb-1">No matching programs</h4>
          <p className="text-xs text-[var(--muted)]">Try adjusting your filters or search criteria above.</p>
        </div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
          {sortedPrograms.map((program) => {
            const imageList = program.carouselImages ? program.carouselImages.split(",").filter(Boolean) : [];
            const bannerUrl = imageList.length > 0 ? `/uploads/${imageList[0]}` : null;

            return (
              <article key={program.id} className="flex flex-col bg-white border border-[var(--line)] rounded-xl overflow-hidden hover:shadow-lg transition-shadow relative">
                
                {/* Scholarship Badge */}
                {program.scholarshipBadge && (
                  <div className="absolute top-3 right-3 z-10 bg-amber-500 text-white text-[9px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded shadow-sm">
                    Scholarships
                  </div>
                )}

                <div className="relative h-48 bg-gray-150 overflow-hidden flex items-center justify-center">
                  {bannerUrl ? (
                    <img src={bannerUrl} className="object-cover w-full h-full" alt={program.title} loading="lazy" />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-[#105e8a] opacity-10"></div>
                      <BookOpen size={48} className="text-[#105e8a] opacity-25" />
                    </>
                  )}
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm text-[var(--brand-blue)] text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded shadow-sm border border-blue-100">
                    {program.department?.name || "General"}
                  </div>
                </div>
                
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-1.5 text-[var(--brand-blue)] mb-2.5">
                    <Globe size={13} className="text-[#105e8a]" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">{program.level}</span>
                  </div>
                  
                  <h3 className="text-base font-bold text-[var(--ink)] leading-snug mb-3 line-clamp-2 min-h-[44px]" title={program.title}>
                    {program.title}
                  </h3>
                  
                  <p className="text-xs text-[var(--muted)] leading-relaxed mb-6 line-clamp-3 flex-1">
                    {program.summary}
                  </p>
                  
                  <div className="grid grid-cols-2 gap-2 border-t border-[var(--line)] pt-3 text-[11px] font-semibold text-[var(--ink)]">
                    <div className="flex items-center gap-1.5">
                      <Clock size={13} className="text-[var(--muted)]" />
                      {program.mode || "Full-Time"}
                    </div>
                    <div className="flex items-center gap-1.5 justify-end">
                      <span className="text-[var(--muted)]">Duration:</span>
                      {program.duration} {program.durationUnit || "Months"}
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center border-b border-[var(--line)] pb-3 pt-2 mb-5 text-[11px] font-semibold text-[var(--ink)]">
                    <div className="flex items-center gap-1.5">
                      <Coins size={13} className="text-[var(--muted)]" />
                      <span className="text-[var(--muted)]">Tuition Fee:</span>
                    </div>
                    <span className="text-[var(--brand-blue)] font-bold">
                      {program.tuitionFee ? settings.formatPrice(program.tuitionFee) : "Contact Us"}
                    </span>
                  </div>
                  
                  <div className="flex gap-3">
                    <Link href={`/programs/${program.slug}`} className="flex-1 text-center py-2.5 rounded border border-[var(--line)] text-[var(--brand-blue)] text-xs font-bold hover:bg-[var(--soft)] transition-colors">
                      View Details
                    </Link>
                    {settings.applyEnabled !== false && (
                      <Link href={settings.applyUrl || "/apply"} className="flex-1 text-center py-2.5 rounded bg-[var(--brand-red)] text-white text-xs font-bold hover:bg-red-700 transition-colors">
                        Apply Now
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
