import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { AdminShell } from "@/components/admin-shell";
import { upsertTranslation } from "@/app/actions/translationActions";
import { prisma } from "@/lib/prisma";
import { LOCALES } from "@/lib/translations";

export default async function EditTranslationPage({
  params,
  searchParams,
}: {
  params: Promise<{ key: string }>;
  searchParams: { error?: string };
}) {
  const { key: encodedKey } = await params;
  const { error } = await searchParams;

  const translationKey = decodeURIComponent(encodedKey);

  // Retrieve translation rows matching key
  const records = await prisma.translation.findMany({
    where: { key: translationKey }
  });

  // Convert to mapping locale -> value
  const valuesMap: Record<string, string> = { en: "", es: "", fr: "" };
  for (const r of records) {
    valuesMap[r.locale] = r.value;
  }

  return (
    <AdminShell
      title="Edit Translations"
      activeHref="/admin/translations"
    >
      <div className="mb-6">
        <Link href="/admin/translations" className="text-sm font-medium text-gray-500 hover:text-gray-900 flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Translations
        </Link>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 max-w-2xl animate-fade-in">
          <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden max-w-2xl">
        <div className="p-6 border-b border-gray-200 bg-gray-50">
          <h2 className="text-lg font-bold text-gray-900">Translation Details</h2>
          <p className="text-sm text-gray-500 mt-1">Configure localized values for the selected translation key.</p>
        </div>

        <div className="p-6">
          <form action={upsertTranslation} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Translation Key</label>
              <input 
                type="text" 
                value={translationKey}
                disabled
                className="w-full h-11 border border-gray-250 bg-gray-50 rounded-md px-4 text-sm font-mono text-gray-500 cursor-not-allowed"
              />
              <input type="hidden" name="key" value={translationKey} />
              <p className="text-[10px] text-gray-400 mt-1 font-semibold">Key is static and cannot be changed.</p>
            </div>

            <div className="border-t border-gray-100 pt-6 space-y-4">
              <h3 className="text-xs font-bold text-gray-900 uppercase tracking-wider">Localized Values</h3>
              
              {LOCALES.map((locale) => (
                <div key={locale}>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                    {locale === "en" ? "English (en)" : locale === "es" ? "Spanish (es)" : "French (fr)"}
                  </label>
                  <textarea 
                    name={`val_${locale}`}
                    rows={3}
                    defaultValue={valuesMap[locale] || ""}
                    placeholder={`${locale === "en" ? "English" : locale === "es" ? "Spanish" : "French"} translation text`}
                    className="w-full border border-gray-200 rounded-md p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#105e8a]/20"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-gray-100">
              <Link href="/admin/translations">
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
      </div>
    </AdminShell>
  );
}
