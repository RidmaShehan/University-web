import { Plus, Languages, Search, Edit2 } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { AdminShell, AdminButton } from "@/components/admin-shell";
import { prisma } from "@/lib/prisma";
import { TranslationActions } from "@/components/admin/translation-actions";
import { hasPermission } from "@/lib/permissions";
import { seedTranslationsIfNeeded } from "@/lib/translations";

export default async function AdminTranslationsPage({
  searchParams,
}: {
  searchParams: { success?: string; error?: string };
}) {
  const { success, error } = await searchParams;

  // Retrieve current active session and user permissions
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  // Check read permission (translations uses settings section)
  if (!hasPermission(user, "settings", "read")) {
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to Translations."));
  }

  const canCreate = hasPermission(user, "settings", "create");
  const canUpdate = hasPermission(user, "settings", "update");
  const canDelete = hasPermission(user, "settings", "delete");

  // Ensure default translation keys are seeded if DB is empty
  await seedTranslationsIfNeeded();

  // Query translation records
  const records = await prisma.translation.findMany();
  
  // Group translation locales by their key
  const grouped: Record<string, Record<string, string>> = {};
  for (const r of records) {
    if (!grouped[r.key]) {
      grouped[r.key] = { en: "", es: "", fr: "" };
    }
    grouped[r.key][r.locale] = r.value;
  }
  
  const keysList = Object.keys(grouped).sort();

  return (
    <AdminShell
      title="Translations Manager"
      eyebrow="Locale Settings"
      activeHref="/admin/translations"
      actions={
        canCreate && (
          <Link href="/admin/translations/create">
            <AdminButton variant="primary">
              <Plus size={16} /> Add Translation Key
            </AdminButton>
          </Link>
        )
      }
    >
      <p className="text-gray-500 text-sm -mt-4 mb-8">Manage localized website strings for English, Spanish, and French languages.</p>

      {/* Alert Banners */}
      {success === "saved" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Translations saved successfully!</span>
        </div>
      )}
      {success === "deleted" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Translation key deleted successfully!</span>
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
              <Languages size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Total Keys</p>
              <p className="text-2xl font-bold text-gray-900 leading-tight">{keysList.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="px-6 py-4 text-xs font-bold text-gray-700 w-1/4">Translation Key</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-700 w-1/4">English (en)</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-700 w-1/4">Spanish (es)</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-700 w-1/4">French (fr)</th>
                <th className="px-6 py-4 text-xs font-bold text-gray-700 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {keysList.map((key) => {
                const values = grouped[key] || { en: "", es: "", fr: "" };
                return (
                  <tr key={key} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs font-bold text-gray-700 bg-gray-50 border border-gray-200 px-2 py-1 rounded">
                        {key}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-800 font-medium truncate max-w-xs">{values.en || "-"}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs">{values.es || "-"}</td>
                    <td className="px-6 py-4 text-sm text-gray-500 truncate max-w-xs">{values.fr || "-"}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-3">
                        {canUpdate && (
                          <Link 
                            href={`/admin/translations/${encodeURIComponent(key)}/edit`}
                            className="p-1.5 rounded hover:bg-gray-100 text-gray-500 hover:text-gray-900 transition-colors"
                            title="Edit Translations"
                          >
                            <Edit2 size={16} />
                          </Link>
                        )}
                        <TranslationActions 
                          translationKey={key}
                          canDelete={canDelete}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </AdminShell>
  );
}
