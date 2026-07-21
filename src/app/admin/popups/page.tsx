import { Save, AlertTriangle, ShieldCheck } from "lucide-react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updatePopupSettings } from "@/app/actions/popupActions";
import { AdminShell } from "@/components/admin-shell";
import { hasPermission } from "@/lib/permissions";

export default async function AdminPopupsPage({
  searchParams,
}: {
  searchParams: { success?: string; error?: string };
}) {
  const { success, error } = await searchParams;

  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "settings", "read")) {
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to Popups & Privacy settings."));
  }

  const canUpdate = hasPermission(user, "settings", "update");

  const settings = await prisma.setting.findMany();
  const settingsMap = settings.reduce((acc: Record<string, string>, setting: any) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {} as Record<string, string>);



  const getSetting = (key: string, fallback: string) => settingsMap[key] || fallback;

  const currentSettings = {
    roadblock_enabled: getSetting("roadblock_enabled", "false"),
    roadblock_title: getSetting("roadblock_title", "Important Notice"),
    roadblock_message: getSetting("roadblock_message", "Welcome to TSHE Campus. Please take a look at our current open admissions and courses list."),
    roadblock_link: getSetting("roadblock_link", "/programs"),
    roadblock_display_mode: getSetting("roadblock_display_mode", "once"),
    
    privacy_cookie_banner_enabled: getSetting("privacy_cookie_banner_enabled", "true"),
    privacy_cookie_banner_title: getSetting("privacy_cookie_banner_title", "Cookie Preference & Privacy"),
    privacy_cookie_banner_message: getSetting("privacy_cookie_banner_message", "We use cookies to optimize performance and understand site usage. By accepting all or custom cookies, you agree to our policies in alignment with Sri Lanka Data Protection Act (PDPA) & GDPR guidelines."),
    privacy_cookie_banner_policy_url: getSetting("privacy_cookie_banner_policy_url", "/about"),
  };

  return (
    <AdminShell title="Popups & Privacy" activeHref="/admin/popups">
      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Privacy and popup settings saved successfully!</span>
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

      <form action={updatePopupSettings} className="space-y-6">
        {canUpdate && (
          <div className="flex justify-end mb-6">
            <button 
              type="submit" 
              className="flex items-center gap-2 bg-[var(--brand-blue)] text-white px-4 py-2 rounded-md hover:bg-blue-800 transition-colors font-medium text-sm shadow-sm"
            >
              <Save size={16} /> Save Changes
            </button>
          </div>
        )}

        <fieldset disabled={!canUpdate} className="grid gap-6 xl:grid-cols-2 border-none p-0 m-0">
          
          {/* Roadblock Popup Settings */}
          <div className="rounded-lg border border-[var(--line)] bg-white p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-[var(--line)] pb-3">
              <AlertTriangle className="text-amber-500" size={20} />
              <h2 className="font-semibold text-[var(--ink)] text-lg">Roadblock Popup Announcement</h2>
            </div>
            
            <div className="grid gap-4">
              <div className="flex items-center justify-between rounded-md border border-[var(--line)] p-4 bg-[var(--soft)]">
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-gray-700">Enable Announcement Popup</span>
                  <p className="text-[10px] text-[var(--muted)] font-semibold">Toggles display of the roadblock popup for site visitors.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    name="roadblock_enabled"
                    value="true"
                    defaultChecked={currentSettings.roadblock_enabled === "true"}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-blue)]"></div>
                </label>
              </div>

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Popup Title
                <input 
                  name="roadblock_title"
                  defaultValue={currentSettings.roadblock_title}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. Campus Admissions Open!"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Message Content
                <textarea 
                  name="roadblock_message"
                  defaultValue={currentSettings.roadblock_message}
                  rows={4}
                  className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]"
                  placeholder="Details of the announcement..."
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                CTA Redirection URL (Button Link)
                <input 
                  name="roadblock_link"
                  defaultValue={currentSettings.roadblock_link}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. /programs or external registration link"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Display Trigger Frequency
                <select 
                  name="roadblock_display_mode"
                  defaultValue={currentSettings.roadblock_display_mode}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-semibold text-[var(--muted)] outline-none bg-white focus:border-[var(--brand-blue)]"
                >
                  <option value="once">Once Per Session (Recommended)</option>
                  <option value="always">Every Single Page Load / Visit</option>
                </select>
              </label>
            </div>
          </div>

          {/* Cookie Consent Settings */}
          <div className="rounded-lg border border-[var(--line)] bg-white p-5 space-y-4 shadow-sm">
            <div className="flex items-center gap-2 border-b border-[var(--line)] pb-3">
              <ShieldCheck className="text-[var(--brand-blue)]" size={20} />
              <h2 className="font-semibold text-[var(--ink)] text-lg">GDPR / Sri Lanka PDPA Consent</h2>
            </div>
            
            <div className="grid gap-4">
              <div className="flex items-center justify-between rounded-md border border-[var(--line)] p-4 bg-[var(--soft)]">
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-gray-700">Enable Consent Banner</span>
                  <p className="text-[10px] text-[var(--muted)] font-semibold">Toggles displaying the advanced privacy cookies consent bar.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    name="privacy_cookie_banner_enabled"
                    value="true"
                    defaultChecked={currentSettings.privacy_cookie_banner_enabled === "true"}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-blue)]"></div>
                </label>
              </div>

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Banner Title
                <input 
                  name="privacy_cookie_banner_title"
                  defaultValue={currentSettings.privacy_cookie_banner_title}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. Privacy preferences"
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Banner Intro Message
                <textarea 
                  name="privacy_cookie_banner_message"
                  defaultValue={currentSettings.privacy_cookie_banner_message}
                  rows={4}
                  className="rounded-md border border-[var(--line)] p-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]"
                  placeholder="Introductory text describing cookie preferences..."
                />
              </label>

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Privacy / Cookies Policy Link
                <input 
                  name="privacy_cookie_banner_policy_url"
                  defaultValue={currentSettings.privacy_cookie_banner_policy_url}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]"
                  placeholder="e.g. /about or custom privacy document link"
                />
              </label>
            </div>
          </div>

        </fieldset>
      </form>
    </AdminShell>
  );
}
