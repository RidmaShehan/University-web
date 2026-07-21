import { 
  Building2, 
  UsersRound, 
  GraduationCap, 
  BookOpen, 
  Compass, 
  Download, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import { PublicShell } from "@/components/site-shell";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

const defaultValuesList = [
  { "title": "Integrity", "text": "Upholding the highest moral standards in our academic and professional pursuits." },
  { "title": "Innovation", "text": "Encouraging creative thinking and the application of new solutions to learning." },
  { "title": "Inclusivity", "text": "Welcoming diversity and ensuring equal opportunities for learners from all backgrounds." }
];

const defaultLeadershipMembers = [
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
];

const defaultFacilitiesList = [
  { "title": "Central Library", "image": "https://images.unsplash.com/photo-1507842217343-583bb7270b66?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Advanced Labs", "image": "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Student Lounge", "image": "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Main Auditorium", "image": "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Sports Complex", "image": "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" },
  { "title": "Creative Studios", "image": "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" }
];

export default async function AboutPage() {
  // Fetch settings from DB
  const settings = await prisma.setting.findMany();
  const settingsMap = settings.reduce((acc: Record<string, string>, setting: any) => {
    acc[setting.key] = setting.value;
    return acc;
  }, {} as Record<string, string>);



  const getSetting = (key: string, fallback: string) => settingsMap[key] || fallback;

  // Safe JSON parsing
  const parseJson = (str: string | null, fallback: any) => {
    if (!str) return fallback;
    try {
      return JSON.parse(str);
    } catch {
      return fallback;
    }
  };

  const aboutHeroTitle = getSetting("about_hero_title", "Empowering global citizens through transformative education.");
  const aboutHeroSubtitle = getSetting("about_hero_subtitle", "TSHE Campus is dedicated to fostering academic excellence, innovation, and leadership, preparing students to shape the world of tomorrow.");
  const aboutHeroImage = getSetting("about_hero_image", "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&q=80");

  const aboutMdTitle = getSetting("about_md_title", "Message from the Managing Director");
  const aboutMdName = getSetting("about_md_name", "Sujee Wijewardhana");
  const aboutMdRole = getSetting("about_md_role", "Managing Director, TSHE Campus");
  const aboutMdImage = getSetting("about_md_image", "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80");
  const aboutMdExperience = getSetting("about_md_experience", "15+ Years of Academic Excellence");
  const aboutMdMsg1 = getSetting("about_md_message_1", "We welcome you to TSHE Campus. Our commitment is to provide an environment that is not only conducive to learning but also encouraging of individual growth. We aim to break down boundaries and empower the next generation of leaders.");
  const aboutMdMsg2 = getSetting("about_md_message_2", "Under my leadership, we have prioritized international collaboration and student-centric learning. We believe that learning is a dynamic process of acquiring knowledge, values, and developing the critical thinking skills needed for the challenges of today.");
  const aboutMdMsg3 = getSetting("about_md_message_3", "We hope you will take this opportunity to learn more about our courses and campus facilities. We look forward to welcoming you to be part of our dynamic, inclusive community.");

  const aboutHistoryTitle = getSetting("about_history_title", "Institutional History");
  const aboutHistoryText1 = getSetting("about_history_text_1", "Founded in 2010, TSHE Campus began with a small group of students. Recognizing the growing need for high-quality, international education at an affordable price, we expand our course offerings to include undergraduate and postgraduate programmes.");
  const aboutHistoryText2 = getSetting("about_history_text_2", "Today, our campus accommodates thousands of students, offering degrees in Business, IT, and HR, in partnership with top foreign universities.");

  const aboutValuesTitle = getSetting("about_values_title", "Core Values");
  const coreValues = parseJson(settingsMap["about_values_list"], defaultValuesList);

  const aboutLeadershipTitle = getSetting("about_leadership_title", "University Leadership");
  const aboutLeadershipSubtitle = getSetting("about_leadership_subtitle", "Our senior leadership team represents the highest academic and professional standards, committed to institutional excellence.");
  const leadershipMembers = parseJson(settingsMap["about_leadership_members"], defaultLeadershipMembers);

  const aboutFacilitiesTitle = getSetting("about_facilities_title", "World-Class Facilities");
  const aboutFacilitiesSubtitle = getSetting("about_facilities_subtitle", "Modern spaces designed for collaborative study and innovation.");
  const facilitiesList = parseJson(settingsMap["about_facilities_list"], defaultFacilitiesList);

  const aboutCtaTitle = getSetting("about_cta_title", "Start Your Journey Today");
  const aboutCtaText = getSetting("about_cta_text", "Join all the cohorts of 2026+ students. Intake starts soon at our campus.");
  const aboutCtaProspectusLabel = getSetting("about_cta_prospectus_label", "Download Prospectus 2026");
  const aboutCtaProspectusUrl = getSetting("about_cta_prospectus_url", "#");
  const aboutCtaInfoLabel = getSetting("about_cta_info_label", "Request Information");
  const aboutCtaInfoUrl = getSetting("about_cta_info_url", "/contact");

  const showApply = settingsMap["apply_enabled"] !== "false";
  const applyUrl = settingsMap["apply_url"] || "/apply";

  return (
    <PublicShell>
      {/* 1. Hero Section */}
      <section className="relative bg-gray-900 text-white min-h-[360px] flex items-center overflow-hidden py-16">
        <div className="absolute inset-0 z-0">
          <img src={aboutHeroImage} alt="Campus Header" className="w-full h-full object-cover opacity-30 object-center" loading="lazy" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/70 to-transparent"></div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="max-w-3xl">
            <span className="bg-[var(--brand-red)] text-white text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded mb-4 inline-block">
              ABOUT US
            </span>
            <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white leading-tight mb-4">
              {aboutHeroTitle}
            </h1>
            <p className="text-sm md:text-base text-gray-300 leading-relaxed max-w-2xl font-light">
              {aboutHeroSubtitle}
            </p>
          </div>
        </div>
      </section>

      {/* 2. MD Message Section */}
      <section className="bg-white py-20 border-b border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[440px_1fr] gap-12 items-start">
            {/* Left MD Pic with Experience Badge */}
            <div className="relative">
              <div className="aspect-[4/5] rounded-xl overflow-hidden shadow-lg border border-[var(--line)] bg-gray-100">
                <img src={aboutMdImage} alt="Managing Director" className="w-full h-full object-cover" loading="lazy" />
              </div>
              <div className="absolute -bottom-6 -right-4 bg-[#105e8a] text-white p-5 rounded-lg shadow-xl max-w-[200px] border border-blue-500">
                <p className="text-xs font-bold leading-normal">{aboutMdExperience}</p>
              </div>
            </div>

            {/* Right Message Body */}
            <div className="space-y-6 lg:pl-6">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)]">
                {aboutMdTitle}
              </h2>
              <div className="space-y-4 text-sm text-[var(--muted)] leading-relaxed font-light">
                <p className="italic text-base text-[var(--ink)] font-normal border-l-2 border-[var(--brand-red)] pl-4 my-6">
                  {aboutMdMsg1}
                </p>
                <p>{aboutMdMsg2}</p>
                <p>{aboutMdMsg3}</p>
              </div>
              <div className="border-t border-[var(--line)] pt-4 mt-6">
                <p className="font-bold text-[var(--ink)] text-base leading-tight">{aboutMdName}</p>
                <p className="text-xs font-semibold text-[var(--brand-red)] uppercase tracking-wider mt-1">{aboutMdRole}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. History & Values Section */}
      <section className="bg-[#f8f9fc] py-20 border-b border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Left History */}
            <div className="space-y-6">
              <span className="text-[10px] font-bold text-[var(--brand-red)] uppercase tracking-widest">OUR HISTORY</span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)]">
                {aboutHistoryTitle}
              </h2>
              <div className="space-y-4 text-sm text-[var(--muted)] leading-relaxed font-light">
                <p>{aboutHistoryText1}</p>
                <p>{aboutHistoryText2}</p>
              </div>
            </div>

            {/* Right Values */}
            <div className="space-y-6">
              <span className="text-[10px] font-bold text-[#105e8a] uppercase tracking-widest">CORE VALUES</span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)]">
                {aboutValuesTitle}
              </h2>
              <div className="space-y-4">
                {coreValues.map((value: any, idx: number) => (
                  <div key={idx} className="flex gap-4 p-4 rounded-lg bg-white border border-[var(--line)] shadow-sm">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-[var(--brand-blue)]">
                      <ShieldCheck size={18} />
                    </span>
                    <div>
                      <h4 className="font-bold text-sm text-[var(--ink)] mb-1">{value.title}</h4>
                      <p className="text-xs text-[var(--muted)] leading-relaxed">{value.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Leadership Section */}
      <section className="bg-white py-20 border-b border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)] mb-4">
              {aboutLeadershipTitle}
            </h2>
            <p className="text-sm text-[var(--muted)] leading-relaxed">
              {aboutLeadershipSubtitle}
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadershipMembers.map((member: any, idx: number) => (
              <div key={idx} className="flex flex-col items-center text-center p-6 bg-[#f8f9fc] border border-[var(--line)] rounded-xl hover:shadow-md transition-shadow">
                <div className="size-24 rounded-full overflow-hidden border border-[var(--line)] shadow-sm bg-gray-100 mb-4">
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" loading="lazy" />
                </div>
                <h4 className="font-bold text-sm text-[var(--ink)] leading-tight mb-1">{member.name}</h4>
                <p className="text-[10px] font-bold text-[var(--brand-red)] uppercase tracking-wider mb-3 min-h-[30px] flex items-center justify-center leading-tight">
                  {member.role}
                </p>
                <p className="text-xs text-[var(--muted)] leading-normal font-light">
                  {member.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Facilities Section */}
      <section className="bg-[#f8f9fc] py-20 border-b border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-[var(--ink)] mb-2">
                {aboutFacilitiesTitle}
              </h2>
              <p className="text-xs md:text-sm text-[var(--muted)] leading-normal max-w-xl">
                {aboutFacilitiesSubtitle}
              </p>
            </div>
            <Link href="/programs" className="text-xs font-bold text-[var(--brand-blue)] flex items-center gap-1.5 hover:underline uppercase tracking-wider shrink-0 bg-white border border-[var(--line)] px-4 py-2 rounded-md shadow-sm">
              View Programs <ArrowRight size={14} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {facilitiesList.map((facility: any, idx: number) => (
              <div key={idx} className="relative aspect-[4/3] rounded-xl overflow-hidden group shadow-sm border border-[var(--line)]">
                <img src={facility.image} alt={facility.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center text-white">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[var(--brand-red)]"></span>
                    <span className="font-bold text-sm">{facility.title}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Footer CTA Banner */}
      <section className="bg-[#0c4e75] text-white py-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-white/[0.03] z-0"></div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10 text-center max-w-3xl">
          <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-4">
            {aboutCtaTitle}
          </h2>
          <p className="text-sm md:text-base text-blue-100 font-light mb-8 max-w-2xl mx-auto leading-relaxed">
            {aboutCtaText}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href={aboutCtaProspectusUrl} 
              className="bg-[var(--brand-red)] hover:bg-red-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-md shadow-md transition-colors flex items-center gap-2"
            >
              <Download size={14} /> {aboutCtaProspectusLabel}
            </Link>
            <Link 
              href={aboutCtaInfoUrl} 
              className="border border-blue-300 hover:bg-blue-800 text-white font-bold text-xs uppercase tracking-wider px-6 py-3 rounded-md transition-colors"
            >
              {aboutCtaInfoLabel}
            </Link>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
