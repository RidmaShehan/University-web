import { AdminShell, AdminButton } from "@/components/admin-shell";
import { Plus, Building2, Eye, Search, ChevronDown, ArrowUpDown, Globe, MoreVertical, Edit2, Phone, Mail } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export default async function DepartmentsPage({
  searchParams,
}: {
  searchParams: { success?: string; error?: string };
}) {
  const { success, error } = await searchParams;

  // Retrieve current active session and user
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  // Check read permission
  if (!hasPermission(user, "departments", "read")) {
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to Departments."));
  }

  const canCreate = hasPermission(user, "departments", "create");
  const canUpdate = hasPermission(user, "departments", "update");

  const departments = await prisma.department.findMany({
    orderBy: { createdAt: 'desc' }
  });

  return (
    <AdminShell
      title="University Departments"
      eyebrow="Departments Management"
      activeHref="/admin/departments"
      actions={
        canCreate && (
          <Link href="/admin/departments/create">
            <AdminButton variant="primary">
              <Plus size={16} /> Add Department
            </AdminButton>
          </Link>
        )
      }
    >
      {/* Alert Banners */}
      {success === "created" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Department added successfully!</span>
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

      <p className="text-gray-500 text-sm -mt-4 mb-8">Manage university colleges, administrative units, and research centers.</p>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center">
              <Building2 size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Units</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">{departments.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search by name, code or head of department..." 
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20"
            />
          </div>
          
          <div className="flex items-center gap-3">
            <button className="flex items-center justify-between gap-8 px-4 py-2 border border-gray-200 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              All Categories <ChevronDown size={16} className="text-gray-400" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50">
              <ArrowUpDown size={16} className="text-gray-400" /> Sort
            </button>
          </div>
        </div>

        {departments.length === 0 ? (
          <div className="p-12 text-center flex flex-col items-center justify-center">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <Building2 className="text-gray-400" size={24} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-1">No Departments Found</h3>
            <p className="text-sm text-gray-500 max-w-md mx-auto">You haven't added any departments yet. Click "Add Department" to get started.</p>
          </div>
        ) : (
          <>
            {/* Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[800px]">
                <thead>
                  <tr className="bg-gray-50 border-b border-gray-200">
                    <th className="px-6 py-3 text-xs font-bold text-gray-700">Department Name</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-700">Short Code</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-700">Head / Lead</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-700">Contact Details</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-700">Visibility</th>
                    <th className="px-6 py-3 text-xs font-bold text-gray-700 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {departments.map((dept) => (
                    <tr key={dept.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center flex-shrink-0">
                            <Building2 size={16} />
                          </div>
                          <div>
                            <p className="font-bold text-gray-900 text-sm">{dept.name}</p>
                            <p className="text-xs text-gray-500 mt-0.5">Academic Entity</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4"><span className="text-sm font-bold text-[#105e8a]">{dept.slug}</span></td>
                      <td className="px-6 py-4"><span className="text-sm font-medium text-gray-900">Unassigned</span></td>
                      <td className="px-6 py-4">
                        <div className="text-xs text-gray-500 space-y-1">
                          <p className="flex items-center gap-1.5"><Mail size={12} /> -</p>
                          <p className="flex items-center gap-1.5"><Phone size={12} /> -</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-gray-100 border border-gray-200 text-xs font-medium text-gray-600">
                          <Globe size={12} /> Public
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 text-gray-400">
                          {canUpdate && (
                            <button className="p-1.5 hover:text-gray-900 transition-colors"><Edit2 size={16} /></button>
                          )}
                          <button className="p-1.5 hover:text-gray-900 transition-colors"><Eye size={16} /></button>
                          <button className="p-1.5 hover:text-gray-900 transition-colors"><MoreVertical size={16} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="p-4 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm text-gray-500 font-medium">Showing <span className="font-bold text-gray-900">1-{departments.length}</span> of <span className="font-bold text-gray-900">{departments.length}</span> departments</p>
              <div className="flex gap-1">
                <button className="px-3 py-1 text-sm font-medium text-gray-500 hover:text-gray-700" disabled>Previous</button>
                <button className="w-8 h-8 rounded bg-[#105e8a] text-white text-sm font-medium flex items-center justify-center">1</button>
                <button className="px-3 py-1 text-sm font-medium text-gray-700 hover:text-gray-900" disabled>Next</button>
              </div>
            </div>
          </>
        )}
      </div>
    </AdminShell>
  );
}
