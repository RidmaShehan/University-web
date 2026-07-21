import {
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  GraduationCap,
  HeartHandshake,
  LibraryBig,
  Microscope,
  ShieldCheck,
  UsersRound,
} from "lucide-react";

export const university = {
  name: "Northbridge International University",
  shortName: "NIU",
  tagline: "Calm minds. Serious futures.",
  email: "admissions@northbridge.edu",
  phone: "+1 (555) 014-2048",
  address: "1200 Meridian Avenue, Boston, MA 02115",
};

export function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/admissions", label: "Admissions" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
  { href: "/admin", label: "Admin" },
];

export const departments = [
  "Business & Management",
  "Computing & Data",
  "Engineering",
  "Health Sciences",
  "Design & Media",
  "Humanities",
];

export const heroSlides = [
  {
    eyebrow: "Applications open for 2027",
    title: "A modern university for focused, global learning.",
    text: "Study in calm, high-trust academic spaces with career-led programs, research mentoring, and student support built around real outcomes.",
    action: "Explore programs",
    href: "/programs",
  },
  {
    eyebrow: "Student success",
    title: "Small cohorts, strong advising, clear pathways.",
    text: "From first inquiry to graduation, NIU connects students with advisors, faculty mentors, industry partners, and international services.",
    action: "Meet admissions",
    href: "/contact",
  },
  {
    eyebrow: "Research with purpose",
    title: "Labs, studios, and fieldwork that serve communities.",
    text: "Our schools collaborate across technology, health, business, and public impact to solve practical problems with ethical depth.",
    action: "Our story",
    href: "/about",
  },
];

export const programs = [
  {
    title: "BSc Computer Science",
    department: "Computing & Data",
    level: "Undergraduate",
    duration: "4 years",
    mode: "On campus",
    intake: "September / January",
    summary: "Software engineering, AI foundations, cyber security, and cloud systems with industry studio projects.",
  },
  {
    title: "MSc Data Analytics",
    department: "Computing & Data",
    level: "Postgraduate",
    duration: "18 months",
    mode: "Hybrid",
    intake: "September",
    summary: "Applied statistics, machine learning, data governance, and executive dashboards for decision science.",
  },
  {
    title: "BBA International Business",
    department: "Business & Management",
    level: "Undergraduate",
    duration: "3 years",
    mode: "On campus",
    intake: "September / May",
    summary: "Global strategy, accounting, entrepreneurship, supply chains, and responsible management practice.",
  },
  {
    title: "MBA Strategic Leadership",
    department: "Business & Management",
    level: "Postgraduate",
    duration: "1 year",
    mode: "Weekend",
    intake: "January / July",
    summary: "A focused executive route for managers leading transformation, finance, people, and market growth.",
  },
  {
    title: "BEng Sustainable Engineering",
    department: "Engineering",
    level: "Undergraduate",
    duration: "4 years",
    mode: "On campus",
    intake: "September",
    summary: "Systems design, renewable infrastructure, materials, robotics, and practical engineering studios.",
  },
  {
    title: "BSc Public Health",
    department: "Health Sciences",
    level: "Undergraduate",
    duration: "3 years",
    mode: "On campus",
    intake: "September / January",
    summary: "Epidemiology, health promotion, policy, field research, and community wellbeing practice.",
  },
  {
    title: "BA Digital Media Design",
    department: "Design & Media",
    level: "Undergraduate",
    duration: "3 years",
    mode: "Studio",
    intake: "September",
    summary: "UX design, motion systems, brand storytelling, creative coding, and portfolio-led production.",
  },
  {
    title: "MA Global Studies",
    department: "Humanities",
    level: "Postgraduate",
    duration: "1 year",
    mode: "Hybrid",
    intake: "January",
    summary: "International relations, ethics, language, migration, and policy research for public leadership.",
  },
];

export function getProgramBySlug(slug: string) {
  return programs.find((program) => slugify(program.title) === slug);
}

export const events = [
  {
    title: "International Open Day",
    date: "2026-08-12",
    time: "10:00 AM",
    location: "Main Campus and Online",
    type: "Admissions",
    summary: "Meet faculty, tour student spaces, and get one-to-one guidance on program selection and scholarships.",
  },
  {
    title: "AI, Ethics, and Society Forum",
    date: "2026-09-03",
    time: "4:30 PM",
    location: "Research Theatre",
    type: "Research",
    summary: "A public lecture and panel on trustworthy artificial intelligence across education, health, and policy.",
  },
  {
    title: "Graduate Career Week",
    date: "2026-09-21",
    time: "9:00 AM",
    location: "Employability Hub",
    type: "Careers",
    summary: "Employer clinics, portfolio reviews, interview labs, and networking sessions for final-year students.",
  },
  {
    title: "Design Studio Showcase",
    date: "2026-10-08",
    time: "6:00 PM",
    location: "Media Gallery",
    type: "Exhibition",
    summary: "Student work across product design, service design, motion systems, and community storytelling.",
  },
];

export function getEventBySlug(slug: string) {
  return events.find((event) => slugify(event.title) === slug);
}

export const news = [
  {
    title: "NIU launches Center for Responsible AI",
    category: "Research",
    summary: "The center will support faculty, student, and industry projects in trustworthy data systems.",
  },
  {
    title: "New international scholarship pathway announced",
    category: "Admissions",
    summary: "Scholarship review now includes academic merit, leadership experience, and community contribution.",
  },
  {
    title: "Public health students begin city wellbeing project",
    category: "Community",
    summary: "Students will work with local partners on data-informed wellbeing and prevention initiatives.",
  },
];

export const studentServices = [
  "Academic advising",
  "International visa support",
  "Scholarships and financial aid",
  "Career development",
  "Wellbeing and counselling",
  "Library and learning skills",
];

export const recentPrograms = programs.slice(0, 4);
export const recentEvents = events.slice(0, 3);

export const stats = [
  { value: "42+", label: "degree pathways" },
  { value: "68", label: "countries represented" },
  { value: "14:1", label: "student faculty ratio" },
  { value: "91%", label: "graduate employment" },
];

export const featureCards = [
  {
    icon: GraduationCap,
    title: "Admissions CRM ready",
    text: "Inquiry capture, program interest, student profile notes, and advisor assignment are modeled in the admin area.",
  },
  {
    icon: HeartHandshake,
    title: "Student support",
    text: "Academic advising, wellbeing, international student services, financial aid, and career coaching are visible from day one.",
  },
  {
    icon: Microscope,
    title: "Research identity",
    text: "Clear space for research centers, public lectures, labs, publications, and community partnerships.",
  },
  {
    icon: LibraryBig,
    title: "Academic credibility",
    text: "Program structures include levels, departments, intakes, delivery modes, durations, and outcomes.",
  },
];

export const adminModules = [
  { title: "Departments", count: departments.length, icon: Building2, status: "Manage program filters" },
  { title: "Programs", count: programs.length, icon: BookOpen, status: "Publish, edit, archive" },
  { title: "Events", count: events.length, icon: CalendarDays, status: "Registration workflow" },
  { title: "Inquiries", count: 128, icon: UsersRound, status: "Auto-assign by program" },
  { title: "Live chat", count: 24, icon: HeartHandshake, status: "Pusher-ready inbox" },
  { title: "Careers", count: 19, icon: BriefcaseBusiness, status: "Employer posts" },
  { title: "Accreditations", count: 7, icon: ShieldCheck, status: "Quality assurance" },
];

export const inquiries = [
  { name: "Amara Perera", program: "BSc Computer Science", status: "New", advisor: "Unassigned" },
  { name: "Daniel Stone", program: "MBA Strategic Leadership", status: "Contacted", advisor: "Maya Chen" },
  { name: "Lina Hassan", program: "MA Global Studies", status: "Application started", advisor: "Noah Reid" },
];
