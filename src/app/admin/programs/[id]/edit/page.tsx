import { AdminShell } from "@/components/admin-shell";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { ProgramForm } from "@/components/admin/program-form";
import { redirect } from "next/navigation";
import { seedFacultyIfNeeded } from "@/lib/seeding";

export default async function EditProgramPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: { error?: string };
}) {
  const { id } = await params;
  const { error } = await searchParams;

  // Run seed check for faculty members
  await seedFacultyIfNeeded();

  // Load program detail from database
  const program = await prisma.program.findUnique({
    where: { id }
  });

  if (!program) {
    redirect("/admin/programs?error=" + encodeURIComponent("Program not found."));
  }

  // Load select option collections from database
  const departments = await prisma.department.findMany({
    where: { status: "ACTIVE" },
    orderBy: { name: "asc" },
    select: { id: true, name: true }
  });

  const facultyList = await prisma.faculty.findMany({
    orderBy: { name: "asc" }
  });

  const mediaList = await prisma.media.findMany({
    orderBy: { createdAt: "desc" },
    select: { id: true, filename: true, url: true }
  });

  // Map to matching initialData model format
  const serializedProgram = {
    id: program.id,
    title: program.title,
    slug: program.slug,
    departmentId: program.departmentId,
    level: program.level,
    duration: program.duration,
    durationUnit: program.durationUnit || "Months",
    mode: program.mode,
    intake: program.intake,
    summary: program.summary,
    description: program.description || "",
    internalId: program.internalId || "",
    tuitionFee: program.tuitionFee || "",
    intakeDates: program.intakeDates || "",
    scholarshipBadge: program.scholarshipBadge,
    primaryLanguage: program.primaryLanguage || "English (Academic)",
    metaTitle: program.metaTitle || "",
    metaDescription: program.metaDescription || "",
    carouselImages: program.carouselImages || "",
    facultyIds: program.facultyIds || "",
    applicationDeadlines: program.applicationDeadlines || "",
    status: program.status
  };

  return (
    <AdminShell
      title="Edit Program"
      eyebrow="Program Editor"
      activeHref="/admin/programs"
    >
      <div className="mb-6 flex items-center justify-between">
        <Link href="/admin/programs" className="text-sm font-medium text-gray-500 hover:text-gray-900 flex items-center gap-2">
          <ArrowLeft size={16} /> Back to Programs
        </Link>
        <span className="text-xs text-gray-400 font-semibold italic">Last Saved: {program.updatedAt.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })}</span>
      </div>

      {error && (
        <div className="p-4 bg-rose-50 border border-rose-200 text-rose-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-rose-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>{decodeURIComponent(error)}</span>
        </div>
      )}

      {/* Main Multi-Section Form Component loaded with initial database values */}
      <ProgramForm 
        initialData={serializedProgram}
        departments={departments}
        facultyList={facultyList}
        mediaList={mediaList}
      />
    </AdminShell>
  );
}
