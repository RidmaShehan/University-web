import { AdminShell } from "@/components/admin-shell";
import { createDepartment } from "@/app/actions/departmentActions";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default async function CreateDepartmentPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const { error } = await searchParams;

  return (
    <AdminShell
      title="Create Department"
      activeHref="/admin/departments"
    >
      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}
      <div className="mb-6">
        <Link href="/admin/departments" className="text-sm font-medium text-gray-500 hover:text-gray-900 flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Departments
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden max-w-2xl">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Department Details</h2>
          <p className="text-sm text-gray-500 mt-1">Enter the details for the new department.</p>
        </div>

        <div className="p-6">
          <form action={createDepartment} className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-sm font-bold text-gray-700 mb-1">
                Department Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20 focus:border-[#105e8a]"
                placeholder="e.g., School of Business"
              />
            </div>

            <div>
              <label htmlFor="slug" className="block text-sm font-bold text-gray-700 mb-1">
                URL Slug
              </label>
              <input
                type="text"
                id="slug"
                name="slug"
                required
                className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20 focus:border-[#105e8a]"
                placeholder="e.g., school-of-business"
              />
              <p className="text-xs text-gray-500 mt-1">This will be used in the URL. Use lowercase letters and hyphens.</p>
            </div>

            <div>
              <label htmlFor="status" className="block text-sm font-bold text-gray-700 mb-1">
                Status
              </label>
              <select
                id="status"
                name="status"
                className="w-full appearance-none bg-white border border-gray-300 rounded-md py-2 px-3 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20 focus:border-[#105e8a]"
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
              </select>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
              <Link
                href="/admin/departments"
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="px-4 py-2 text-sm font-medium text-white bg-[#105e8a] border border-transparent rounded-md hover:bg-[#0d4a6d]"
              >
                Create Department
              </button>
            </div>
          </form>
        </div>
      </div>
    </AdminShell>
  );
}
