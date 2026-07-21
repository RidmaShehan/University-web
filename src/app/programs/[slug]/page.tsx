import { ArrowRight, ChevronRight, Download, Link as LinkIcon, Mail, Phone, CalendarDays, Clock, MapPin, Building, GraduationCap, ChevronDown, CheckCircle2, Coins } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PublicShell } from "@/components/site-shell";
import { prisma } from "@/lib/prisma";

export default async function ProgramDetailPage({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  
  const program = await prisma.program.findUnique({
    where: { slug },
    include: { department: true }
  });

  if (!program) {
    notFound();
  }

  const settings = await prisma.setting.findMany();
  const settingsMap = settings.reduce((acc: Record<string, string>, s: any) => {
    acc[s.key] = s.value;
    return acc;
  }, {} as Record<string, string>);


  const currencyCode = settingsMap["currency_code"] || "LKR";

  const formatPrice = (val: string | number) => {
    const symbolMap = {
      USD: "$",
      LKR: "Rs. ",
      EUR: "€",
      GBP: "£",
      INR: "₹",
      AED: "AED ",
      AUD: "A$",
      CAD: "C$",
      SGD: "S$"
    } as Record<string, string>;
    const symbol = symbolMap[currencyCode] || "$";
    return `${symbol}${val}`;
  };

  // Parse JSON strings gracefully
  const parseJson = (str: string | null, fallback: any = []) => {
    if (!str) return fallback;
    try {
      const parsed = JSON.parse(str);
      // If it parsed as a string but we want an array, handle it (for CSV inputs)
      if (typeof parsed === 'string' && Array.isArray(fallback)) {
        return parsed.split(',').map(s => s.trim());
      }
      return parsed;
    } catch (e) {
      // If it's just raw text meant for an array, split it
      if (Array.isArray(fallback)) {
        return str.split(/[,;\n]/).map(s => s.trim()).filter(Boolean);
      }
      return fallback;
    }
  };

  const learningOutcomes = parseJson(program.learningOutcomes, []);
  const careerPaths = parseJson(program.careerPaths, []);
  const curriculum = parseJson(program.curriculum, []);
  const admissionReqs = parseJson(program.admissionRequirements, {});
  const fees = parseJson(program.feesAndFunding, {});
  const deadlines = parseJson(program.applicationDeadlines, {});

  return (
    <PublicShell>
      {/* Top Banner */}
      <div className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-[var(--ink)]">Home</Link>
            <ChevronRight size={12} />
            <Link href="/programs" className="hover:text-[var(--ink)]">Programs</Link>
            <ChevronRight size={12} />
            <Link href={`/departments`} className="hover:text-[var(--ink)]">{program.department?.name || 'Department'}</Link>
            <ChevronRight size={12} />
            <span className="text-[var(--brand-blue)] font-bold">{program.title}</span>
          </div>
          
          <div className="flex justify-between items-start mb-8 flex-col lg:flex-row gap-6">
            <div>
              <div className="flex items-center gap-4 mb-4">
                <span className="bg-[var(--brand-blue)] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
                  {program.department?.name || 'Academic Program'}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--muted)] border border-[var(--line)] px-2.5 py-1 rounded">
                  {program.level}
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-[var(--ink)] max-w-2xl mb-4">
                {program.title}
              </h1>
              <p className="text-[var(--muted)] max-w-3xl text-sm md:text-base leading-relaxed">
                {program.summary}
              </p>
            </div>
            <div className="flex gap-4 w-full lg:w-auto">
              <Link href="/contact" className="flex-1 lg:flex-none text-center bg-[var(--brand-red)] text-white px-6 py-2.5 rounded font-bold text-sm hover:bg-red-700 transition-colors">
                Apply Now
              </Link>
              <Link href="/contact" className="flex-1 lg:flex-none text-center border border-[var(--line)] text-[var(--brand-blue)] px-6 py-2.5 rounded font-bold text-sm hover:bg-[var(--soft)] transition-colors">
                Request Info
              </Link>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div className="flex flex-wrap border-y border-[var(--line)] py-6 gap-x-12 gap-y-6">
            <div className="flex items-center gap-3">
              <Clock className="text-[var(--muted)]" size={20} />
              <div>
                <p className="text-[10px] uppercase font-bold text-[var(--muted)]">DURATION</p>
                <p className="font-semibold text-sm text-[var(--ink)]">{program.duration}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <CalendarDays className="text-[var(--muted)]" size={20} />
              <div>
                <p className="text-[10px] uppercase font-bold text-[var(--muted)]">START DATES</p>
                <p className="font-semibold text-sm text-[var(--ink)]">{program.intake}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="text-[var(--muted)]" size={20} />
              <div>
                <p className="text-[10px] uppercase font-bold text-[var(--muted)]">LOCATION</p>
                <p className="font-semibold text-sm text-[var(--ink)]">{program.location || 'Main Campus'}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Building className="text-[var(--muted)]" size={20} />
              <div>
                <p className="text-[10px] uppercase font-bold text-[var(--muted)]">FORMAT</p>
                <p className="font-semibold text-sm text-[var(--ink)]">{program.mode}</p>
              </div>
            </div>
            {program.tuitionFee && (
              <div className="flex items-center gap-3">
                <Coins className="text-[var(--muted)]" size={20} />
                <div>
                  <p className="text-[10px] uppercase font-bold text-[var(--muted)]">TUITION FEE</p>
                  <p className="font-semibold text-sm text-[var(--ink)]">{formatPrice(program.tuitionFee)}</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1fr_340px] gap-12">
            <div>
              {/* Main Content Image/Video */}
              <div className="w-full h-64 md:h-96 bg-gray-900 rounded-xl mb-12">
                <img src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80" alt="Students" className="w-full h-full object-cover rounded-xl opacity-80" loading="lazy" />
              </div>
              
              {/* Program Overview */}
              <div className="mb-12 border-b border-[var(--line)] pb-12">
                <h2 className="text-xl font-bold text-[var(--ink)] mb-4">Program Overview</h2>
                <p className="text-sm text-[var(--muted)] leading-relaxed mb-8">
                  {program.summary}
                </p>
                
                {(learningOutcomes.length > 0 || careerPaths.length > 0) && (
                  <div className="grid sm:grid-cols-2 gap-8">
                    {learningOutcomes.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-4 flex items-center gap-2">
                          <GraduationCap size={16} /> Learning Outcomes
                        </h3>
                        <ul className="space-y-3">
                          {learningOutcomes.map((outcome: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                              <span className="w-1 h-1 rounded-full bg-[var(--brand-blue)] mt-2 shrink-0"></span>
                              {outcome}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {careerPaths.length > 0 && (
                      <div>
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--ink)] mb-4 flex items-center gap-2">
                          <Building size={16} /> Career Paths
                        </h3>
                        <ul className="space-y-3">
                          {careerPaths.map((path: string, idx: number) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-[var(--muted)]">
                              <span className="w-1 h-1 rounded-full bg-[var(--brand-blue)] mt-2 shrink-0"></span>
                              {path}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Course Curriculum */}
              {curriculum.length > 0 && (
                <div className="mb-12 border-b border-[var(--line)] pb-12">
                  <h2 className="text-xl font-bold text-[var(--ink)] mb-6">Course Curriculum</h2>
                  <div className="space-y-4">
                    {curriculum.map((year: any, idx: number) => (
                      <div key={idx} className="border border-[var(--line)] rounded-lg overflow-hidden">
                        <div className="bg-[var(--soft)] p-4 flex justify-between items-center cursor-pointer">
                          <div className="flex items-center gap-3">
                            <div className="w-6 h-6 rounded-full bg-[var(--brand-blue)] text-white flex items-center justify-center text-xs font-bold">{idx + 1}</div>
                            <span className="font-bold text-[var(--ink)] text-sm">{year.year || `Year ${idx + 1}`}</span>
                          </div>
                          <ChevronDown size={18} className="text-[var(--muted)]" />
                        </div>
                        {year.modules && year.modules.length > 0 && (
                          <div className="p-4 bg-white space-y-4">
                            {year.modules.map((mod: any, mIdx: number) => (
                              <div key={mIdx} className="flex justify-between items-center text-sm border-b border-[var(--line)] pb-3">
                                <span className="text-[var(--ink)]">{mod.name || mod}</span>
                                {mod.credits && <span className="font-semibold text-[var(--muted)]">{mod.credits}</span>}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Admission Requirements */}
              {(Object.keys(admissionReqs).length > 0 || Object.keys(deadlines).length > 0) && (
                <div className="mb-12 border-b border-[var(--line)] pb-12">
                  <h2 className="text-xl font-bold text-[var(--ink)] mb-6">Admission Information</h2>
                  <div className="grid md:grid-cols-2 gap-8">
                    {Object.keys(admissionReqs).length > 0 && (
                      <div>
                        {Object.entries(admissionReqs).map(([category, reqs]: [string, any], idx) => (
                          <div key={idx} className="mb-6">
                            <h3 className="text-[10px] font-bold text-[var(--muted)] uppercase tracking-wider mb-4">{category}</h3>
                            <ul className="space-y-4">
                              {(Array.isArray(reqs) ? reqs : [reqs]).map((req: string, rIdx: number) => (
                                <li key={rIdx} className="flex items-start gap-3">
                                  <CheckCircle2 size={16} className="text-[var(--muted)] shrink-0 mt-0.5" />
                                  <span className="text-sm text-[var(--muted)]">{req}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                    {Object.keys(deadlines).length > 0 && (
                      <div>
                        <div className="border border-[var(--line)] rounded-lg p-5">
                          <h3 className="text-sm font-bold text-[var(--ink)] mb-4 flex items-center gap-2">
                            <CalendarDays size={16} /> Application Deadlines
                          </h3>
                          <div className="space-y-3">
                            {Object.entries(deadlines).map(([deadlineName, date]: [string, any], idx) => (
                              <div key={idx} className="flex justify-between items-center text-sm border-b border-[var(--line)] pb-2">
                                <span className="text-[var(--muted)]">{deadlineName}</span>
                                <span className="font-bold text-[var(--ink)]">{date}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Fees & Funding */}
              {Object.keys(fees).length > 0 && (
                <div className="mb-12 border-b border-[var(--line)] pb-12">
                  <h2 className="text-xl font-bold text-[var(--ink)] mb-6">Fees & Funding</h2>
                  <div className="border border-[var(--line)] rounded-lg overflow-hidden">
                    <div className="flex justify-between items-center p-4 border-b border-[var(--line)] bg-[var(--soft)]">
                      <span className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider">Expense Category</span>
                      <span className="text-xs font-bold text-[var(--muted)] uppercase tracking-wider">Estimated Cost</span>
                    </div>
                    {Object.entries(fees).map(([feeName, cost]: [string, any], idx) => (
                      <div key={idx} className={`flex justify-between items-center p-4 ${idx === Object.keys(fees).length - 1 ? 'bg-[var(--soft)] font-bold' : 'border-b border-[var(--line)]'}`}>
                        <span className="text-sm text-[var(--ink)] font-medium">{feeName}</span>
                        <span className="text-sm text-[var(--ink)] font-bold">{cost}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Admission Contact */}
              <div className="border border-[var(--line)] rounded-xl p-6 bg-white">
                <h3 className="font-bold text-[var(--ink)] text-sm mb-6">Admission Contact</h3>
                <div className="space-y-3 text-xs border-b border-[var(--line)] pb-5 mb-5">
                  <a href="mailto:admissions@university.edu" className="flex items-center gap-2 font-medium text-[var(--muted)] hover:text-[var(--brand-blue)] transition-colors">
                    <Mail size={14} /> admissions@university.edu
                  </a>
                  <a href="tel:+15551234567" className="flex items-center gap-2 font-medium text-[var(--muted)] hover:text-[var(--brand-blue)] transition-colors">
                    <Phone size={14} /> +1 555-123-4567
                  </a>
                </div>
                <Link href="/contact" className="block text-center w-full bg-[var(--brand-blue)] text-white font-bold text-xs py-3 rounded hover:bg-blue-800 transition-colors">
                  CONTACT ADMISSIONS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}
