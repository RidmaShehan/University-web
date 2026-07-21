import { Save } from "lucide-react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateSettings } from "@/app/actions/settingsActions";
import { university as defaultUniversity } from "@/lib/data";
import { ContactSettingsForm } from "@/components/admin/contact-settings-form";
import { AdminShell } from "@/components/admin-shell";
import { hasPermission } from "@/lib/permissions";

const defaultContactCards = JSON.stringify([
  {
    title: "General Enquiries",
    desc: "For general information about TSHE Campus.",
    phone: "+1 (555) 123-4567",
    email: "info@tshecampus.edu"
  },
  {
    title: "Admissions Office",
    desc: "For questions regarding applications and enrollment.",
    phone: "+1 (555) 987-6543",
    email: "admissions@tshecampus.edu"
  },
  {
    title: "International Office",
    desc: "Support for international students and exchange programs.",
    phone: "+1 (555) 456-7890",
    email: "international@tshecampus.edu"
  }
], null, 2);

const defaultIntlOffices = JSON.stringify([
  { region: "Europe", city: "London, UK" },
  { region: "Asia Pacific", city: "Singapore" },
  { region: "Middle East", city: "Dubai, UAE" },
  { region: "Latin America", city: "São Paulo, Brazil" },
  { region: "North America", city: "New York, USA" },
  { region: "Africa", city: "Nairobi, Kenya" },
  { region: "South Asia", city: "New Delhi, India" },
  { region: "East Asia", city: "Tokyo, Japan" }
], null, 2);

export default async function AdminSettingsPage({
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
  if (!hasPermission(user, "settings", "read")) {
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to Settings."));
  }

  const canUpdate = hasPermission(user, "settings", "update");

  // Fetch settings from the database
  const settings = await prisma.setting.findMany();
  
  // Convert array to a key-value map for easy access
  const settingsMap = settings.reduce((acc: Record<string, string>, setting: any) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {} as Record<string, string>);



  // Fallback to default values if not set in DB
  const getSetting = (key: string, fallback: string) => settingsMap[key] || fallback;

  const currentSettings = {
    name: getSetting("name", defaultUniversity.name),
    shortName: getSetting("shortName", defaultUniversity.shortName),
    email: getSetting("email", defaultUniversity.email),
    phone: getSetting("phone", defaultUniversity.phone),
    address: getSetting("address", defaultUniversity.address),
    // Contact page settings
    contact_hero_title: getSetting("contact_hero_title", "Get in Touch"),
    contact_hero_subtitle: getSetting("contact_hero_subtitle", "We're here to help. Reach out to the relevant department below or send us a message directly."),
    contact_cards: getSetting("contact_cards", defaultContactCards),
    contact_intl_offices: getSetting("contact_intl_offices", defaultIntlOffices),
    contact_tech_support_phone: getSetting("contact_tech_support_phone", "+1 234 567 8900"),
    apply_url: getSetting("apply_url", "/apply"),
    apply_enabled: getSetting("apply_enabled", "true"),
    contact_map_query: getSetting("contact_map_query", ""),
    currency_code: getSetting("currency_code", "LKR"),
  };

  return (
    <AdminShell
      title="Settings"
      activeHref="/admin/settings"
    >
      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Settings saved successfully!</span>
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
      
      <form action={updateSettings} className="space-y-6">
        {canUpdate && (
          <div className="flex justify-end mb-6">
            <button 
              type="submit" 
              className="flex items-center gap-2 bg-[var(--brand-blue)] text-white px-4 py-2 rounded-md hover:bg-blue-800 transition-colors font-medium text-sm animate-pulse-subtle"
            >
              <Save size={16} /> Save changes
            </button>
          </div>
        )}

        <fieldset disabled={!canUpdate} className="grid gap-6 xl:grid-cols-2 border-none p-0 m-0">
          {/* Profile Section */}
          <div className="rounded-lg border border-[var(--line)] bg-white p-5 space-y-4">
            <h2 className="font-semibold text-[var(--ink)] text-lg border-b border-[var(--line)] pb-3">University Profile</h2>
            <div className="grid gap-4">
              {[
                { label: "University name", key: "name", value: currentSettings.name },
                { label: "Short name", key: "shortName", value: currentSettings.shortName },
                { label: "Email", key: "email", value: currentSettings.email },
                { label: "Phone", key: "phone", value: currentSettings.phone },
                { label: "Address", key: "address", value: currentSettings.address },
              ].map((field) => (
                <label key={field.key} className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                  {field.label}
                  <input 
                    name={field.key}
                    defaultValue={field.value}
                    className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
                  />
                </label>
              ))}

              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Global Display Currency
                <select 
                  name="currency_code"
                  defaultValue={currentSettings.currency_code}
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)] bg-white"
                >
                  <option value="LKR">LKR (Rs. - Sri Lankan Rupee)</option>
                  <option value="USD">USD ($ - US Dollar)</option>
                  <option value="EUR">EUR (€ - Euro)</option>
                  <option value="GBP">GBP (£ - British Pound)</option>
                  <option value="INR">INR (₹ - Indian Rupee)</option>
                  <option value="AED">AED (AED - UAE Dirham)</option>
                  <option value="AUD">AUD (A$ - Australian Dollar)</option>
                  <option value="CAD">CAD (C$ - Canadian Dollar)</option>
                  <option value="SGD">SGD (S$ - Singapore Dollar)</option>
                </select>
              </label>
            </div>
          </div>
          
          {/* Brand & Colors */}
          <div className="rounded-lg border border-[var(--line)] bg-white p-5 space-y-4">
            <h2 className="font-semibold text-[var(--ink)] text-lg border-b border-[var(--line)] pb-3">Brand Colors</h2>
            <div className="grid gap-4">
              <div className="flex items-center justify-between rounded-md border border-[var(--line)] p-4">
                <span className="text-sm text-[var(--muted)]">Primary red</span>
                <span className="size-8 rounded-md bg-[var(--brand-red)]" />
              </div>
              <div className="flex items-center justify-between rounded-md border border-[var(--line)] p-4">
                <span className="text-sm text-[var(--muted)]">Primary blue</span>
                <span className="size-8 rounded-md bg-[var(--brand-blue)]" />
              </div>
              <p className="rounded-md bg-[var(--soft)] p-4 text-sm leading-6 text-[var(--muted)]">
                These colors are currently managed in your global CSS. To change them, update the CSS variables in <code>globals.css</code>.
              </p>
            </div>
          </div>

          {/* Admissions Redirections Settings */}
          <div className="rounded-lg border border-[var(--line)] bg-white p-5 space-y-4">
            <h2 className="font-semibold text-[var(--ink)] text-lg border-b border-[var(--line)] pb-3">Admissions Redirections</h2>
            <div className="grid gap-4">
              <label className="grid gap-2 text-sm font-medium text-[var(--ink)]">
                Apply Now Redirection URL
                <input 
                  name="apply_url"
                  defaultValue={currentSettings.apply_url}
                  placeholder="e.g. /apply or external Google Form link"
                  className="h-11 rounded-md border border-[var(--line)] px-3 text-sm font-normal text-[var(--muted)] outline-none focus:border-[var(--brand-blue)]" 
                />
              </label>

              <div className="flex items-center justify-between rounded-md border border-[var(--line)] p-4">
                <div className="space-y-0.5">
                  <span className="text-sm font-bold text-gray-700">Show Apply Now Buttons</span>
                  <p className="text-[10px] text-[var(--muted)] font-semibold">Display "Apply Now" buttons across the public website headers and program cards.</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    name="apply_enabled"
                    value="true"
                    defaultChecked={currentSettings.apply_enabled === "true"}
                    className="sr-only peer" 
                  />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--brand-blue)]"></div>
                </label>
              </div>
            </div>
          </div>

          {/* Contact Page settings */}
          <ContactSettingsForm initialSettings={currentSettings} />
        </fieldset>
      </form>
    </AdminShell>
  );
}
