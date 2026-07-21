"use server";

import fs from "fs";
import path from "path";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/permissions";

const UPLOAD_DIR = path.join(process.cwd(), "public", "uploads");

// Helper to ensure upload dir exists
function ensureUploadDir() {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
}

export async function uploadMedia(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "media", "create")) {
    redirect("/admin/media?error=" + encodeURIComponent("Unauthorized: You do not have permission to upload media files."));
  }

  const file = formData.get("file") as File | null;
  const dimensions = (formData.get("dimensions") as string) || "1920 x 1080";

  if (!file || file.size === 0) {
    redirect("/admin/media?error=" + encodeURIComponent("No file selected or file is empty."));
  }

  // Validate it's an image, document, or video
  const validTypes = [
    "image/jpeg", 
    "image/png", 
    "image/gif", 
    "image/webp", 
    "image/svg+xml", 
    "application/pdf",
    "video/mp4",
    "video/quicktime"
  ];
  if (!validTypes.includes(file.type)) {
    redirect("/admin/media?error=" + encodeURIComponent("Invalid file type. Allowed formats: JPEG, PNG, GIF, WEBP, SVG, PDF, MP4, MOV."));
  }

  try {
    ensureUploadDir();
    
    // Create a clean unique filename
    const timestamp = Date.now();
    const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, "_");
    const filename = `${timestamp}_${cleanName}`;
    const filePath = path.join(UPLOAD_DIR, filename);

    // Write file
    const buffer = Buffer.from(await file.arrayBuffer());
    fs.writeFileSync(filePath, buffer);

    // Save metadata record in DB
    const sizeKb = file.size / 1024;
    const sizeStr = sizeKb > 1024 
      ? `${(sizeKb / 1024).toFixed(1)} MB` 
      : `${sizeKb.toFixed(0)} KB`;

    await prisma.media.create({
      data: {
        filename,
        url: `/uploads/${filename}`,
        size: sizeStr,
        dimensions: file.type.startsWith("image/") ? dimensions : "N/A",
        mimeType: file.type,
        uploadedBy: user?.email || "Admin User",
        tags: file.type.startsWith("image/") ? "Campus,Exterior" : "Documents"
      }
    });

    revalidatePath("/admin/media");
  } catch (e: any) {
    redirect("/admin/media?error=" + encodeURIComponent(e.message || "Failed to upload file."));
  }

  redirect("/admin/media?success=uploaded");
}

export async function deleteMedia(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "media", "delete")) {
    redirect("/admin/media?error=" + encodeURIComponent("Unauthorized: You do not have permission to delete media files."));
  }

  const filename = formData.get("filename") as string | null;

  if (!filename) {
    redirect("/admin/media?error=" + encodeURIComponent("Filename is required to delete."));
  }

  try {
    const filePath = path.join(UPLOAD_DIR, filename);
    
    // 1. Delete physical file
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }

    // 2. Delete DB record
    await prisma.media.deleteMany({
      where: { filename }
    });

    revalidatePath("/admin/media");
  } catch (e: any) {
    redirect("/admin/media?error=" + encodeURIComponent(e.message || "Failed to delete file."));
  }

  redirect("/admin/media?success=deleted");
}

export async function updateMediaDetails(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "media", "update")) {
    redirect("/admin/media?error=" + encodeURIComponent("Unauthorized: You do not have permission to update media settings."));
  }

  const oldFilename = formData.get("oldFilename") as string;
  const newVisibleName = formData.get("visibleName") as string;
  const altText = (formData.get("altText") as string) || "";
  const tags = (formData.get("tags") as string) || "";

  if (!oldFilename || !newVisibleName) {
    redirect("/admin/media?error=" + encodeURIComponent("Filename parameters are required."));
  }

  try {
    const timestamp = oldFilename.split("_")[0];
    const cleanNewName = newVisibleName.replace(/[^a-zA-Z0-9.-]/g, "_");
    const newFilename = `${timestamp}_${cleanNewName}`;

    if (oldFilename !== newFilename) {
      const oldFilePath = path.join(UPLOAD_DIR, oldFilename);
      const newFilePath = path.join(UPLOAD_DIR, newFilename);
      
      // Rename file on disk
      if (fs.existsSync(oldFilePath)) {
        fs.renameSync(oldFilePath, newFilePath);
      }
    }

    // Update details in DB
    await prisma.media.update({
      where: { filename: oldFilename },
      data: {
        filename: newFilename,
        url: `/uploads/${newFilename}`,
        altText,
        tags
      }
    });

    revalidatePath("/admin/media");
  } catch (e: any) {
    redirect("/admin/media?error=" + encodeURIComponent(e.message || "Failed to update media details."));
  }

  redirect("/admin/media?success=updated");
}
