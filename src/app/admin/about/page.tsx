import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { updateSettings } from "@/app/actions/settingsActions";
import { AdminShell } from "@/components/admin-shell";
import { AboutSettingsForm } from "@/components/admin/about-settings-form";
import { Save } from "lucide-react";
import { hasPermission } from "@/lib/permissions";

const defaultValuesList = JSON.stringify([
  { "title": "Integrity", "text": "Upholding the highest moral standards in our academic and professional pursuits." },
  { "title": "Innovation", "text": "Encouraging creative thinking and the application of new solutions to learning." },
  { "title": "Inclusivity", "text": "Welcoming diversity and ensuring equal opportunities for learners from all backgrounds." }
], null, 2);

const defaultLeadershipMembers = JSON.stringify([
  {
    "name": "Dr. Elizabeth Grant",
    "role": "Principal & Dean of Academics",
    "desc": "Expert in higher education policy and quality assurance.",
    "avatar": "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    "name": "Prof. Marcus Chen",
    "role": "Dean of IT & Digital Academy",
    "desc": "Renowned researcher in computer engineering and flexible learning systems.",
    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    "name": "Sarah Montgomery",
    "role": "Director of Student Affairs",
    "desc": "Dedicated to student well-being and campus experience.",
    "avatar": "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  },
  {
    "name": "James T. Wilson",
    "role": "Director of International Partnerships",
    "desc": "Responsible for global university networks and student exchange programs.",
    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
  }
], null, 2);

const defaultFacilitiesList = JSON.stringify([
  { "title": "Central Library", "image": "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Advanced Labs", "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Student Lounge", "image": "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Main Auditorium", "image": "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Sports Complex", "image": "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Creative Studios", "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
], null, 2);

export default async function AdminAboutSettingsPage({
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
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to settings."));
  }

  const canUpdate = hasPermission(user, "settings", "update");

  const settings = await prisma.setting.findMany();
  const settingsMap = settings.reduce((acc: Record<string, string>, setting: any) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {} as Record<string, string>);


  const getSetting = (key: string, fallback: string) => settingsMap[key] || fallback;

  const currentSettings = {
    about_hero_title: getSetting("about_hero_title", "Empowering global citizens through transformative education."),
    about_hero_subtitle: getSetting("about_hero_subtitle", "TSHE Campus is dedicated to fostering academic excellence, innovation, and leadership, preparing students to shape the world of tomorrow."),
    about_hero_image: getSetting("about_hero_image", "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80"),
    
    about_md_title: getSetting("about_md_title", "Message from the Managing Director"),
    about_md_name: getSetting("about_md_name", "Sujee Wijewardhana"),
    about_md_role: getSetting("about_md_role", "Managing Director, TSHE Campus"),
    about_md_image: getSetting("about_md_image", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80"),
    about_md_experience: getSetting("about_md_experience", "15+ Years of Academic Excellence"),
    about_md_message_1: getSetting("about_md_message_1", "We welcome you to TSHE Campus. Our commitment is to provide an environment that is not only conducive to learning but also encouraging of individual growth. We aim to break down boundaries and empower the next generation of leaders."),
    about_md_message_2: getSetting("about_md_message_2", "Under my leadership, we have prioritized international collaboration and student-centric learning. We believe that learning is a dynamic process of acquiring knowledge, values, and developing the critical thinking skills needed for the challenges of today."),
    about_md_message_3: getSetting("about_md_message_3", "We hope you will take this opportunity to learn more about our courses and campus facilities. We look forward to welcoming you to be part of our dynamic, inclusive community."),
    
    about_history_title: getSetting("about_history_title", "Institutional History"),
    about_history_text_1: getSetting("about_history_text_1", "Founded in 2010, TSHE Campus began with a small group of students. Recognizing the growing need for high-quality, international education at an affordable price, we expand our course offerings to include undergraduate and postgraduate programmes."),
    about_history_text_2: getSetting("about_history_text_2", "Today, our campus accommodates thousands of students, offering degrees in Business, IT, and HR, in partnership with top foreign universities."),
    
    about_values_title: getSetting("about_values_title", "Core Values"),
    about_values_list: getSetting("about_values_list", defaultValuesList),
    
    about_leadership_title: getSetting("about_leadership_title", "University Leadership"),
    about_leadership_subtitle: getSetting("about_leadership_subtitle", "Our senior leadership team represents the highest academic and professional standards, committed to institutional excellence."),
    about_leadership_members: getSetting("about_leadership_members", defaultLeadershipMembers),
    
    about_facilities_title: getSetting("about_facilities_title", "World-Class Facilities"),
    about_facilities_subtitle: getSetting("about_facilities_subtitle", "Modern spaces designed for collaborative study and innovation."),
    about_facilities_list: getSetting("about_facilities_list", defaultFacilitiesList),
    
    about_cta_title: getSetting("about_cta_title", "Start Your Journey Today"),
    about_cta_text: getSetting("about_cta_text", "Join all the cohorts of 2026+ students. Intake starts soon at our campus."),
    about_cta_prospectus_label: getSetting("about_cta_prospectus_label", "Download Prospectus 2026"),
    about_cta_prospectus_url: getSetting("about_cta_prospectus_url", "#"),
    about_cta_info_label: getSetting("about_cta_info_label", "Request Information"),
    about_cta_info_url: getSetting("about_cta_info_url", "/contact"),
  };

  return (
    <AdminShell 
      title="About Page Settings"
      activeHref="/admin/about"
    >
      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>About Page layout settings saved successfully!</span>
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

      <form action={updateSettings}>
        {canUpdate && (
          <div className="flex justify-end mb-6">
            <button 
              type="submit" 
              className="flex items-center gap-2 bg-[var(--brand-blue)] text-white px-4 py-2 rounded-md hover:bg-blue-800 transition-colors font-medium text-sm animate-pulse-subtle shadow-sm"
            >
              <Save size={16} /> Save Changes
            </button>
          </div>
        )}

        <fieldset disabled={!canUpdate} className="border-none p-0 m-0">
          <AboutSettingsForm initialSettings={currentSettings} />
        </fieldset>
      </form>
    </AdminShell>
  );
}
