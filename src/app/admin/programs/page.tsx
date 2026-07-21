import { Plus, Search, Download, ChevronDown, Edit2, Eye, Clock, Trash2 } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { AdminButton, AdminShell } from "@/components/admin-shell";
import { prisma } from "@/lib/prisma";
import { ProgramDeleteButton } from "@/components/admin/program-actions";

const DEGREE_LEVELS = [
  "Undergraduate (Bachelor's)",
  "Postgraduate (Master's)",
  "Doctoral (Ph.D.)",
  "Executive Education"
];

export default async function AdminProgramsPage({
  searchParams,
}: {
  searchParams: Promise<{
    success?: string;
    error?: string;
    q?: string;
    dept?: string;
    level?: string;
    status?: string;
  }>;
}) {
  const { success, error, q, dept, level, status } = await searchParams;

  // Retrieve current active session and user
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  // Check read permission
  if (!hasPermission(user, "programs", "read")) {
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to Programs."));
  }

  const canCreate = hasPermission(user, "programs", "create");
  const canUpdate = hasPermission(user, "programs", "update");
  const canDelete = hasPermission(user, "programs", "delete");

  // Fetch departments for filter options
  const filterDepartments = await prisma.department.findMany({
    orderBy: { name: "asc" },
    select: { id: true, name: true }
  });

  // Construct dynamic filtering parameters
  const whereClause: any = {};

  if (q && q.trim().length > 0) {
    whereClause.OR = [
      { title: { contains: q } },
      { slug: { contains: q } },
      { summary: { contains: q } },
      { internalId: { contains: q } }
    ];
  }

  if (dept && dept !== "all") {
    whereClause.departmentId = dept;
  }

  if (level && level !== "all") {
    whereClause.level = level;
  }

  if (status && status !== "all") {
    whereClause.status = status;
  }

  // Load filtered programs from database
  const programs = await prisma.program.findMany({
    where: whereClause,
    include: {
      department: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  });

  const currencySetting = await prisma.setting.findUnique({
    where: { key: "currency_code" }
  });
  const currencyCode = currencySetting?.value || "LKR";

  const formatPrice = (val: string | number) => {
    const symbolMap = {
      USD: "$",
      LKR: "Rs. ",
      EUR: "€",
      GBP: "£",
      INR: "₹",
      AED: "AED ",
      AUD: "A$",
      CAD: "C$",
      SGD: "S$"
    } as Record<string, string>;
    const symbol = symbolMap[currencyCode] || "$";
    return `${symbol}${val}`;
  };

  return (
    <AdminShell
      title="Programs"
      activeHref="/admin/programs"
      actions={
        <>
          <AdminButton variant="outline">
            <Download size={16} /> Export CSV
          </AdminButton>
          {canCreate && (
            <Link href="/admin/programs/create">
              <AdminButton variant="primary">
                <Plus size={16} /> Create New Program
              </AdminButton>
            </Link>
          )}
        </>
      }
    >
      {/* Alert Banners */}
      {success === "created" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Program created successfully!</span>
        </div>
      )}
      {success === "updated" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Program updated successfully!</span>
        </div>
      )}
      {success === "deleted" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Program deleted successfully!</span>
        </div>
      )}
      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      <p className="text-gray-500 text-sm -mt-4 mb-8">Manage university academic offerings, tuition, and publication settings.</p>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        
        {/* Filters Form */}
        <form method="GET" action="/admin/programs" className="p-4 border-b border-gray-200 flex flex-col lg:flex-row lg:items-center gap-4 bg-gray-50">
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            
            {/* Search Input */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Search Programs</label>
              <div className="relative">
                <input 
                  type="text" 
                  name="q"
                  defaultValue={q || ""}
                  placeholder="Title, slug, code..."
                  className="w-full bg-white border border-gray-200 rounded-md py-2 pl-8 pr-3 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-[#105e8a]"
                />
                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400" size={14} />
              </div>
            </div>

            {/* Department Filter */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Department</label>
              <div className="relative">
                <select 
                  name="dept"
                  defaultValue={dept || "all"}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-md py-2 pl-3 pr-10 text-sm text-gray-900 focus:outline-none"
                >
                  <option value="all">All Departments</option>
                  {filterDepartments.map((d) => (
                    <option key={d.id} value={d.id}>{d.name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            {/* Degree Level Filter */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Degree Level</label>
              <div className="relative">
                <select 
                  name="level"
                  defaultValue={level || "all"}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-md py-2 pl-3 pr-10 text-sm text-gray-900 focus:outline-none"
                >
                  <option value="all">All Levels</option>
                  {DEGREE_LEVELS.map((lvl) => (
                    <option key={lvl} value={lvl}>{lvl}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1">Status</label>
              <div className="relative">
                <select 
                  name="status"
                  defaultValue={status || "all"}
                  className="w-full appearance-none bg-white border border-gray-200 rounded-md py-2 pl-3 pr-10 text-sm text-gray-900 focus:outline-none"
                >
                  <option value="all">All Status</option>
                  <option value="DRAFT">Draft</option>
                  <option value="PUBLISHED">Published</option>
                  <option value="ARCHIVED">Archived</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" size={16} />
              </div>
            </div>
          </div>
          
          <div className="flex gap-2 shrink-0 self-end">
            <button 
              type="submit"
              className="h-[38px] px-5 bg-[#105e8a] hover:bg-[#0d4a6d] text-white rounded font-semibold text-xs transition-colors shadow-sm"
            >
              Filter
            </button>
            <Link 
              href="/admin/programs"
              className="h-[38px] px-5 border border-gray-250 bg-white hover:bg-gray-50 text-gray-700 rounded font-semibold text-xs transition-colors flex items-center justify-center shadow-sm"
            >
              Clear
            </Link>
          </div>
        </form>

        {programs.length === 0 ? (
          <div className="p-16 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mb-4 border border-gray-100">
              <Search className="text-gray-400" size={24} />
            </div>
            <h3 className="text-base font-bold text-gray-900 mb-1">No Programs Found</h3>
            <p className="text-xs text-gray-500 max-w-sm">No programs matching the current filters or query were found in the database.</p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[1000px]">
                <thead>
                  <tr className="border-b border-gray-200 bg-gray-50/50">
                    <th className="px-6 py-4 w-10">
                      <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                    </th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-700">Program Details</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-700">Department</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-700">Degree Level</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-700">Tuition</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-700">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-gray-700 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {programs.map((program) => (
                    <tr key={program.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <input type="checkbox" className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" />
                      </td>
                      <td className="px-6 py-4">
                        {canUpdate ? (
                          <Link href={`/admin/programs/${program.id}/edit`} className="font-bold text-[#105e8a] text-sm hover:underline">{program.title}</Link>
                        ) : (
                          <span className="font-bold text-gray-700 text-sm">{program.title}</span>
                        )}
                        <p className="text-xs text-gray-500 mt-0.5 font-mono">Slug: {program.slug} {program.internalId && `· Code: ${program.internalId}`}</p>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-bold text-gray-900">{program.department?.name || 'Unassigned'}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-block px-2.5 py-1 rounded-full border border-gray-200 bg-white text-[10px] font-bold text-gray-600 uppercase tracking-wider">
                          {program.level}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-sm font-semibold text-gray-900">
                          {program.tuitionFee ? formatPrice(program.tuitionFee) : "-"}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        {program.status === 'PUBLISHED' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-100">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span> Published
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-bold border border-amber-100">
                            <Clock size={12} /> {program.status}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 text-gray-400">
                          {canUpdate && (
                            <Link href={`/admin/programs/${program.id}/edit`} className="p-1.5 hover:text-gray-900 transition-colors" title="Edit Program"><Edit2 size={16} /></Link>
                          )}
                          <Link href={`/programs/${program.slug}`} target="_blank" className="p-1.5 hover:text-gray-900 transition-colors" title="View Program"><Eye size={16} /></Link>
                          <ProgramDeleteButton 
                            programId={program.id} 
                            programTitle={program.title} 
                            canDelete={canDelete} 
                          />
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between bg-white">
              <p className="text-sm text-gray-500 font-medium">Showing <span className="font-bold text-gray-900">1 to {programs.length}</span> of <span className="font-bold text-gray-900">{programs.length}</span> results</p>
              <div className="flex gap-1">
                <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-700" disabled>Previous</button>
                <button className="w-8 h-8 rounded bg-[#105e8a] text-white text-sm font-medium flex items-center justify-center">1</button>
                <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-700" disabled>Next</button>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}
