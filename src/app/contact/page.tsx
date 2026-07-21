import { Mail, MapPin, Phone, Globe } from "lucide-react";
import Image from "next/image";
import { PublicShell } from "@/components/site-shell";
import { FadeIn } from "@/components/motion";
import { prisma } from "@/lib/prisma";
import { university as defaultUniversity } from "@/lib/data";

export const revalidate = 60;

const defaultContactCards = [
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
];

const defaultIntlOffices = [
  { region: "Europe", city: "London, UK" },
  { region: "Asia Pacific", city: "Singapore" },
  { region: "Middle East", city: "Dubai, UAE" },
  { region: "Latin America", city: "São Paulo, Brazil" },
  { region: "North America", city: "New York, USA" },
  { region: "Africa", city: "Nairobi, Kenya" },
  { region: "South Asia", city: "New Delhi, India" },
  { region: "East Asia", city: "Tokyo, Japan" }
];

export default async function ContactPage() {
  const settings = await prisma.setting.findMany();
  const settingsMap = settings.reduce((acc: Record<string, string>, s: any) => {
    acc[s.key] = s.value;
    return acc;
  }, {} as Record<string, string>);



  const getSetting = (key: string, fallback: any) => {
    const val = settingsMap[key];
    if (!val) return fallback;
    return val;
  };

  const parseJsonSetting = (key: string, fallback: any) => {
    const val = settingsMap[key];
    if (!val) return fallback;
    try {
      return JSON.parse(val);
    } catch (e) {
      return fallback;
    }
  };

  const universityShortName = getSetting("shortName", defaultUniversity.shortName);
  const universityAddress = getSetting("address", defaultUniversity.address);

  const heroTitle = getSetting("contact_hero_title", "Get in Touch");
  const heroSubtitle = getSetting("contact_hero_subtitle", "We're here to help. Reach out to the relevant department below or send us a message directly.");
  const contactCards = parseJsonSetting("contact_cards", defaultContactCards);
  const intlOffices = parseJsonSetting("contact_intl_offices", defaultIntlOffices);
  const techSupportPhone = getSetting("contact_tech_support_phone", "+1 234 567 8900");
  
  const mapQuery = getSetting("contact_map_query", universityAddress);
  let mapUrl = `https://maps.google.com/maps?q=${encodeURIComponent(mapQuery)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  
  if (mapQuery.startsWith("http")) {
    mapUrl = mapQuery;
  } else if (mapQuery.includes("src=\"")) {
    const match = mapQuery.match(/src="([^"]+)"/);
    if (match) {
      mapUrl = match[1];
    }
  }

  return (
    <PublicShell>
      {/* Hero Section */}
      <section className="relative overflow-hidden h-[400px] flex items-center justify-center text-center">
        <Image 
          src="https://images.unsplash.com/photo-1577563908411-5077b6dc7624?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="Contact Hero"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 max-w-3xl px-4 sm:px-6 lg:px-8 mt-10">
          <FadeIn>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-md">
              {heroTitle}
            </h1>
            <p className="mt-6 text-lg text-white/90 font-medium drop-shadow-sm max-w-2xl mx-auto">
              {heroSubtitle}
            </p>
          </FadeIn>
        </div>
      </section>


      {/* Main Contact Cards */}
      <section className="bg-[var(--soft)] py-20 relative -mt-20 z-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {contactCards.map((card: any, i: number) => (
              <div key={i} className="bg-white rounded-lg shadow-lg border border-[var(--line)] p-8 text-center flex flex-col items-center group hover:-translate-y-2 transition-transform duration-300">
                <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-[var(--brand-blue)] mb-6">
                   <Globe size={28} />
                </div>
                <h3 className="text-xl font-bold text-[var(--ink)] mb-3">{card.title}</h3>
                <p className="text-[var(--muted)] text-sm mb-6 flex-1">{card.desc}</p>
                <div className="w-full pt-6 border-t border-[var(--line)] space-y-3 text-sm text-[var(--ink)] font-medium">
                  <div className="flex items-center justify-center gap-2">
                    <Phone size={16} className="text-[var(--brand-red)]" /> {card.phone}
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Mail size={16} className="text-[var(--brand-red)]" /> {card.email}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form and Map Section */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] mb-8">Send us a Message</h2>
              <form className="grid gap-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">First Name</label>
                    <input className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="John" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">Last Name</label>
                    <input className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="Doe" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">Email Address</label>
                    <input className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="john@example.com" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-[var(--ink)] mb-2">Phone Number</label>
                    <input className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="+1 (555) 000-0000" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--ink)] mb-2">Subject</label>
                  <select className="w-full h-12 rounded border border-[var(--line)] px-4 text-sm outline-none focus:border-[var(--brand-blue)] bg-white">
                    <option>Select a subject...</option>
                    <option>Admissions</option>
                    <option>Programs</option>
                    <option>Campus Visit</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-[var(--ink)] mb-2">Message</label>
                  <textarea className="w-full min-h-32 rounded border border-[var(--line)] p-4 text-sm outline-none focus:border-[var(--brand-blue)]" placeholder="How can we help you?" />
                </div>
                <button
                  type="button"
                  className="w-full h-12 rounded bg-[var(--brand-red)] text-sm font-bold text-white transition hover:bg-red-700"
                >
                  Send Message
                </button>
              </form>
            </div>
            
            <div className="flex flex-col h-full">
              <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)] mb-8">Our Campus</h2>
              <div className="flex-1 rounded-xl overflow-hidden border border-[var(--line)] shadow-sm bg-gray-50 relative min-h-[400px]">
                <iframe 
                  src={mapUrl}
                  className="absolute inset-0 w-full h-full border-0"
                  allowFullScreen
                  loading="lazy"
                  title="Campus Map Location"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* International Offices */}
      <section className="bg-[var(--soft)] py-24 border-t border-[var(--line)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-[var(--ink)]">International Offices</h2>
            <p className="mt-4 text-[var(--muted)] max-w-2xl mx-auto">
              We have regional offices around the world to assist international applicants in their local time zones.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {intlOffices.map((office: any, i: number) => (
              <div key={i} className="bg-white border border-[var(--line)] rounded-lg p-6 hover:shadow-md transition-shadow">
                <h4 className="font-bold text-[var(--brand-blue)] text-lg mb-2">{office.region}</h4>
                <div className="flex items-start gap-2 text-sm text-[var(--ink)] mb-4">
                  <MapPin size={16} className="text-[var(--muted)] mt-0.5" />
                  <span>{office.city}</span>
                </div>
                <button className="text-xs font-bold text-[var(--brand-red)] uppercase tracking-wider hover:underline">
                  Contact Office →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Support Banner */}
      <section className="bg-[var(--brand-blue)] text-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold mb-2">Need immediate technical support?</h3>
            <p className="text-blue-100 text-sm">Visit our IT Helpdesk or call {techSupportPhone}</p>
          </div>
          <button className="bg-white text-[var(--brand-blue)] px-6 py-2.5 rounded font-bold text-sm hover:bg-gray-100 transition-colors whitespace-nowrap">
            IT Helpdesk
          </button>
        </div>
      </section>

    </PublicShell>
  );
}
