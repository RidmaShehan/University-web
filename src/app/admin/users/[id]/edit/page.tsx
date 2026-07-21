import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin-shell";
import { editUser } from "@/app/actions/userActions";
import { prisma } from "@/lib/prisma";
import { SECTIONS, UserPermissionsConfig } from "@/lib/permissions";

export default async function EditUserPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: { error?: string };
}) {
  const { id } = await params;
  const { error } = await searchParams;

  // Retrieve targeted user
  const user = await prisma.user.findUnique({
    where: { id }
  });

  if (!user) {
    notFound();
  }

  // Parse existing privileges
  let userPerms: UserPermissionsConfig = {};
  try {
    userPerms = user.permissions ? JSON.parse(user.permissions) : {};
  } catch (e) {
    console.error("Failed to parse user permissions: ", e);
  }

  return (
    <AdminShell
      title="Edit Administrator"
      activeHref="/admin/users"
    >
      <div className="mb-6">
        <Link href="/admin/users" className="text-sm font-medium text-gray-500 hover:text-gray-900 flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Administrators
        </Link>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 max-w-4xl animate-fade-in">
          <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden max-w-4xl">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Account Details</h2>
          <p className="text-sm text-gray-500 mt-1">Modify credential settings and section privileges for this account.</p>
        </div>

        <form action={editUser}>
          <input type="hidden" name="userId" value={user.id} />
          
          <div className="p-6 space-y-8">
            {/* Account Credentials */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-755 mb-2">Email Address</label>
                <input 
                  type="email" 
                  name="email" 
                  required
                  defaultValue={user.email}
                  placeholder="admin@university.edu"
                  className="w-full h-11 border border-gray-200 rounded-md px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-755 mb-2">Update Password (Leave blank to keep current)</label>
                <input 
                  type="password" 
                  name="password" 
                  placeholder="Enter new password if you want to change it"
                  className="w-full h-11 border border-gray-200 rounded-md px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-755 mb-2">Role Privilege</label>
                <select 
                  name="role" 
                  required
                  defaultValue={user.role}
                  className="w-full h-11 border border-gray-200 rounded-md px-4 text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20 bg-white"
                >
                  <option value="ADMIN">ADMIN</option>
                  <option value="SUPERADMIN">SUPERADMIN</option>
                </select>
              </div>
            </div>

            {/* Permissions Matrix */}
            <div className="border-t border-gray-100 pt-6">
              <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Section Privileges</h3>
              <div className="border border-gray-200 rounded-lg overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-200">
                      <th className="px-6 py-3.5 text-xs font-bold text-gray-700">Module Section</th>
                      <th className="px-6 py-3.5 text-xs font-bold text-gray-700 text-center">Read / Access</th>
                      <th className="px-6 py-3.5 text-xs font-bold text-gray-700 text-center">Create / Add</th>
                      <th className="px-6 py-3.5 text-xs font-bold text-gray-700 text-center">Update / Edit</th>
                      <th className="px-6 py-3.5 text-xs font-bold text-gray-700 text-center">Delete / Remove</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {SECTIONS.map((section) => {
                      const perms = userPerms[section] || { read: true, create: true, update: true, delete: true };
                      return (
                        <tr key={section} className="hover:bg-gray-50/50">
                          <td className="px-6 py-4">
                            <span className="font-bold text-gray-800 text-sm capitalize">{section}</span>
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input 
                              type="checkbox" 
                              name={`perm_${section}_read`} 
                              defaultChecked={perms.read} 
                              className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" 
                            />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input 
                              type="checkbox" 
                              name={`perm_${section}_create`} 
                              defaultChecked={perms.create} 
                              className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" 
                            />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input 
                              type="checkbox" 
                              name={`perm_${section}_update`} 
                              defaultChecked={perms.update} 
                              className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" 
                            />
                          </td>
                          <td className="px-6 py-4 text-center">
                            <input 
                              type="checkbox" 
                              name={`perm_${section}_delete`} 
                              defaultChecked={perms.delete} 
                              className="w-4 h-4 text-[#105e8a] border-gray-300 rounded focus:ring-[#105e8a]" 
                            />
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div className="p-6 bg-gray-50 border-t border-gray-200 flex justify-end gap-3">
            <Link href="/admin/users">
              <button 
                type="button" 
                className="h-11 px-6 border border-gray-300 rounded text-sm font-semibold text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </Link>
            <button 
              type="submit" 
              className="h-11 px-6 bg-[#ef4444] hover:bg-[#dc2626] text-white rounded text-sm font-semibold transition-colors"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </AdminShell>
  );
}
