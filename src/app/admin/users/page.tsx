import { Plus, Users, ShieldAlert, KeyRound } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { AdminShell, AdminButton } from "@/components/admin-shell";
import { prisma } from "@/lib/prisma";
import { UserActions } from "@/components/admin/user-actions";
import { hasPermission } from "@/lib/permissions";

export default async function AdminUsersPage({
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
  if (!hasPermission(user, "users", "read")) {
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to User Management."));
  }

  const canCreate = hasPermission(user, "users", "create");
  const canUpdate = hasPermission(user, "users", "update");
  const canDelete = hasPermission(user, "users", "delete");

  // Query users from database
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" }
  });

  return (
    <AdminShell
      title="System Administrators"
      eyebrow="User Management"
      activeHref="/admin/users"
      actions={
        canCreate && (
          <Link href="/admin/users/create">
            <AdminButton variant="primary">
              <Plus size={16} /> Create New User
            </AdminButton>
          </Link>
        )
      }
    >
      <p className="text-gray-500 text-sm -mt-4 mb-8">Manage administrator accounts, security credentials, and role privileges.</p>

      {/* Alert Banners */}
      {success === "created" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>User account created successfully!</span>
        </div>
      )}
      {success === "updated" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>User account updated successfully!</span>
        </div>
      )}
      {success === "deleted" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>User account deleted successfully!</span>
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

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center">
              <Users size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Administrators</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">{users.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-red-50 text-red-600 flex items-center justify-center">
              <ShieldAlert size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Super Admins</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">
                {users.filter(u => u.role === "SUPERADMIN" || u.role === "SUPER_ADMIN").length || 1}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-xs font-bold text-gray-700">Administrator Email</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-700">Role Privilege</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-700">Registration Date</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {users.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded bg-[#f0f7fb] text-[#105e8a] flex items-center justify-center flex-shrink-0">
                        <KeyRound size={16} />
                      </div>
                      <span className="font-bold text-gray-900 text-sm">{item.email}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-wider ${
                      item.role === "SUPERADMIN" || item.role === "SUPER_ADMIN"
                        ? "border-red-200 bg-red-50 text-red-700"
                        : "border-blue-200 bg-blue-50 text-blue-700"
                    }`}>
                      {item.role}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-gray-500 font-medium">
                      {item.createdAt.toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric"
                      })}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-3">
                      {canUpdate && (
                        <Link 
                          href={`/admin/users/${item.id}/edit`}
                          className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
                          title="Edit User"
                        >
                          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                          </svg>
                        </Link>
                      )}
                      <UserActions 
                        userId={item.id}
                        userEmail={item.email}
                        currentUserEmail={user?.email || ""}
                        canDelete={canDelete}
                      />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
