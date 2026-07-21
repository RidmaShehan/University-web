import {
  Building2,
  CalendarDays,
  LayoutDashboard,
  Settings2,
  UsersRound,
  BookOpen,
  Image as ImageIcon,
  Languages,
  ShieldCheck,
} from "lucide-react";

export const adminNav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/programs", label: "Programs", icon: BookOpen, section: "programs" },
  { href: "/admin/departments", label: "Departments", icon: Building2, section: "departments" },
  { href: "/admin/events", label: "Events", icon: CalendarDays, section: "events" },
  { href: "/admin/media", label: "Media Library", icon: ImageIcon, section: "media" },
  { href: "/admin/translations", label: "Translations", icon: Languages, section: "settings" },
  { href: "/admin/users", label: "Users", icon: UsersRound, section: "users" },
  { href: "/admin/settings", label: "Settings", icon: Settings2, section: "settings" },
  { href: "/admin/popups", label: "Popups & Privacy", icon: ShieldCheck, section: "settings" },
  { href: "/admin/about", label: "About Page", icon: Settings2, section: "settings" },
];
