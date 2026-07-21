import fs from "fs";
import path from "path";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { hasPermission } from "@/lib/permissions";
import { AdminShell } from "@/components/admin-shell";
import { MediaLibraryManager } from "@/components/admin/media-library-manager";
import { prisma } from "@/lib/prisma";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// Helper to ensure database has all disk uploads (auto-sync)
async function syncDatabaseWithDisk() {
  try {
    if (!fs.existsSync(UPLOAD_DIR)) {
      fs.mkdirSync(UPLOAD_DIR, { recursive: true });
    }

    const filenames = fs.readdirSync(UPLOAD_DIR).filter(f => !f.startsWith("."));
    
    // Find already registered assets
    const registered = await prisma.media.findMany({
      select: { filename: true }
    });
    const registeredSet = new Set(registered.map(r => r.filename));

    for (const filename of filenames) {
      if (!registeredSet.has(filename)) {
        const filePath = path.join(UPLOAD_DIR, filename);
        const stats = fs.statSync(filePath);
        
        const sizeKb = stats.size / 1024;
        const sizeStr = sizeKb > 1024 
          ? `${(sizeKb / 1024).toFixed(1)} MB` 
          : `${sizeKb.toFixed(0)} KB`;

        const ext = path.extname(filename).toLowerCase();
        const isImage = [".jpg", ".jpeg", ".png", ".gif", ".webp", ".svg"].includes(ext);

        await prisma.media.create({
          data: {
            filename,
            url: `/uploads/${filename}`,
            size: sizeStr,
            dimensions: isImage ? "1920 x 1080" : "N/A",
            mimeType: isImage ? `image/${ext.replace(".", "")}` : "application/pdf",
            uploadedBy: "System Sync",
            tags: isImage ? "Campus,Exterior" : "Documents"
          }
        });
      }
    }
  } catch (err) {
    console.error("Failed to auto-sync files to database:", err);
  }
}

export default async function AdminMediaPage({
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
  if (!hasPermission(user, "media", "read")) {
    redirect("/admin?error=" + encodeURIComponent("Unauthorized access to Media."));
  }

  const canCreate = hasPermission(user, "media", "create");
  const canUpdate = hasPermission(user, "media", "update");
  const canDelete = hasPermission(user, "media", "delete");

  // Sync disk uploads with database
  await syncDatabaseWithDisk();

  // Query assets from DB
  const mediaRecords = await prisma.media.findMany({
    orderBy: { createdAt: "desc" }
  });

  // Query programs and events references to map usages
  const programs = await prisma.program.findMany({ select: { title: true, slug: true, summary: true } });
  const events = await prisma.event.findMany({ select: { title: true, slug: true, summary: true } });

  const usageMap: Record<string, { type: "Program" | "Event"; title: string; slug: string }[]> = {};
  
  for (const m of mediaRecords) {
    usageMap[m.filename] = [];

    // Check if filename is mentioned in program summaries
    for (const p of programs) {
      if (p.summary && p.summary.includes(m.filename)) {
        usageMap[m.filename].push({ type: "Program", title: p.title, slug: p.slug });
      }
    }

    // Check if filename is mentioned in event summaries
    for (const e of events) {
      if (e.summary && e.summary.includes(m.filename)) {
        usageMap[m.filename].push({ type: "Event", title: e.title, slug: e.slug });
      }
    }
  }

  // Map to matching client components interface
  const serializedAssets = mediaRecords.map((m) => ({
    id: m.id,
    filename: m.filename,
    url: m.url,
    size: m.size,
    dimensions: m.dimensions,
    mimeType: m.mimeType,
    altText: m.altText,
    tags: m.tags,
    uploadedBy: m.uploadedBy,
    createdAt: m.createdAt.toISOString()
  }));

  return (
    <AdminShell
      title="Media Library"
      eyebrow="Asset Management"
      activeHref="/admin/media"
    >
      <p className="text-gray-500 text-sm -mt-4 mb-8">Manage, upload, search and configure visual files and documents across site pages.</p>

      {/* Alert Banners */}
      {success === "uploaded" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>File uploaded successfully!</span>
        </div>
      )}
      {success === "deleted" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>File deleted successfully!</span>
        </div>
      )}
      {success === "updated" && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-lg flex items-center gap-2 text-sm font-semibold mb-6 animate-fade-in">
          <svg className="w-5 h-5 text-emerald-500 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>Media details updated successfully!</span>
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

      {/* Main interactive media manager */}
      <MediaLibraryManager 
        assets={serializedAssets}
        usageMap={usageMap}
        canCreate={canCreate}
        canUpdate={canUpdate}
        canDelete={canDelete}
      />
    </AdminShell>
  );
}
