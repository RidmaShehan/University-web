"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/permissions";

export async function createProgram(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "programs", "create")) {
    redirect("/admin/programs?error=" + encodeURIComponent("Unauthorized: You do not have permission to create programs."));
  }

  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const departmentId = formData.get("departmentId") as string;
  const level = formData.get("level") as string;
  const duration = formData.get("duration") as string;
  const durationUnit = (formData.get("durationUnit") as string) || "Months";
  const mode = (formData.get("mode") as string) || "Full-Time";
  const intake = (formData.get("intake") as string) || "Fall";
  const summary = formData.get("summary") as string;
  const description = formData.get("description") as string;
  const internalId = formData.get("internalId") as string;
  const tuitionFee = formData.get("tuitionFee") as string;
  const intakeDates = formData.get("intakeDates") as string;
  const scholarshipBadge = formData.get("scholarshipBadge") === "on" || formData.get("scholarshipBadge") === "true";
  const primaryLanguage = (formData.get("primaryLanguage") as string) || "English (Academic)";
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const carouselImages = formData.get("carouselImages") as string;
  const facultyIds = formData.get("facultyIds") as string;
  const status = formData.get("status") as string || "DRAFT";

  if (!title || !slug || !departmentId || !level || !duration || !summary) {
    redirect("/admin/programs/create?error=" + encodeURIComponent("All core fields are required."));
  }

  try {
    await prisma.program.create({
      data: {
        title,
        slug,
        departmentId,
        level,
        duration,
        durationUnit,
        mode,
        intake,
        summary,
        description,
        internalId,
        tuitionFee,
        intakeDates,
        scholarshipBadge,
        primaryLanguage,
        metaTitle,
        metaDescription,
        carouselImages,
        facultyIds,
        status
      },
    });

    revalidatePath("/admin/programs");
    revalidatePath("/programs");
  } catch (e: any) {
    redirect("/admin/programs/create?error=" + encodeURIComponent(e.message || "Failed to create program."));
  }

  redirect("/admin/programs?success=created");
}

export async function updateProgram(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "programs", "update")) {
    redirect("/admin/programs?error=" + encodeURIComponent("Unauthorized: You do not have permission to edit programs."));
  }

  const id = formData.get("id") as string;
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const departmentId = formData.get("departmentId") as string;
  const level = formData.get("level") as string;
  const duration = formData.get("duration") as string;
  const durationUnit = (formData.get("durationUnit") as string) || "Months";
  const mode = (formData.get("mode") as string) || "Full-Time";
  const intake = (formData.get("intake") as string) || "Fall";
  const summary = formData.get("summary") as string;
  const description = formData.get("description") as string;
  const internalId = formData.get("internalId") as string;
  const tuitionFee = formData.get("tuitionFee") as string;
  const intakeDates = formData.get("intakeDates") as string;
  const scholarshipBadge = formData.get("scholarshipBadge") === "on" || formData.get("scholarshipBadge") === "true";
  const primaryLanguage = (formData.get("primaryLanguage") as string) || "English (Academic)";
  const metaTitle = formData.get("metaTitle") as string;
  const metaDescription = formData.get("metaDescription") as string;
  const carouselImages = formData.get("carouselImages") as string;
  const facultyIds = formData.get("facultyIds") as string;
  const status = formData.get("status") as string || "DRAFT";

  if (!id || !title || !slug || !departmentId || !level || !duration || !summary) {
    redirect(`/admin/programs?error=` + encodeURIComponent("ID and all core fields are required."));
  }

  try {
    await prisma.program.update({
      where: { id },
      data: {
        title,
        slug,
        departmentId,
        level,
        duration,
        durationUnit,
        mode,
        intake,
        summary,
        description,
        internalId,
        tuitionFee,
        intakeDates,
        scholarshipBadge,
        primaryLanguage,
        metaTitle,
        metaDescription,
        carouselImages,
        facultyIds,
        status
      },
    });

    revalidatePath("/admin/programs");
    revalidatePath(`/admin/programs/${id}/edit`);
    revalidatePath("/programs");
    revalidatePath(`/programs/${slug}`);
  } catch (e: any) {
    redirect(`/admin/programs?error=` + encodeURIComponent(e.message || "Failed to update program."));
  }

  redirect("/admin/programs?success=updated");
}

export async function deleteProgramAction(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "programs", "delete")) {
    redirect("/admin/programs?error=" + encodeURIComponent("Unauthorized: You do not have permission to delete programs."));
  }

  const id = formData.get("id") as string;

  if (!id) {
    redirect("/admin/programs?error=" + encodeURIComponent("Program ID is required."));
  }

  try {
    await prisma.program.delete({
      where: { id }
    });

    revalidatePath("/admin/programs");
    revalidatePath("/programs");
  } catch (e: any) {
    redirect("/admin/programs?error=" + encodeURIComponent(e.message || "Failed to delete program."));
  }

  redirect("/admin/programs?success=deleted");
}

export async function getDepartmentsForNav() {
  try {
    return await prisma.department.findMany({
      where: { status: "ACTIVE" },
      orderBy: { name: "asc" },
      select: { id: true, name: true, slug: true }
    });
  } catch (error) {
    console.error("Failed to load nav departments:", error);
    return [];
  }
}

export async function universalSearch(query: string) {
  if (!query || query.trim().length === 0) {
    return { programs: [], events: [] };
  }

  const q = query.trim().toLowerCase();

  try {
    const programs = await prisma.program.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { title: { contains: q } },
          { summary: { contains: q } },
          { internalId: { contains: q } }
        ]
      },
      select: { id: true, title: true, slug: true, level: true },
      take: 5
    });

    const events = await prisma.event.findMany({
      where: {
        status: "PUBLISHED",
        OR: [
          { title: { contains: q } },
          { summary: { contains: q } }
        ]
      },
      select: { id: true, title: true, slug: true, type: true },
      take: 5
    });

    return { programs, events };
  } catch (error) {
    console.error("Universal search error:", error);
    return { programs: [], events: [] };
  }
}


