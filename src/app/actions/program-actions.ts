"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createProgram(formData: FormData) {
  try {
    const title = formData.get("title") as string;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    const departmentId = formData.get("departmentId") as string;
    const level = formData.get("level") as string;
    const duration = formData.get("duration") as string;
    const mode = formData.get("mode") as string;
    const intake = formData.get("intake") as string;
    const summary = formData.get("summary") as string;
    const status = formData.get("status") as string || "DRAFT";

    await prisma.program.create({
      data: {
        title,
        slug,
        departmentId,
        level,
        duration,
        mode,
        intake,
        summary,
        status,
      },
    });

    revalidatePath("/admin/programs");
    revalidatePath("/programs");
    return { success: true };
  } catch (error) {
    console.error("Failed to create program", error);
    return { success: false, error: "Failed to create program" };
  }
}

export async function updateProgramStatus(id: string, newStatus: string) {
  try {
    await prisma.program.update({
      where: { id },
      data: { status: newStatus },
    });
    revalidatePath("/admin/programs");
    revalidatePath("/programs");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to update status" };
  }
}

export async function deleteProgram(id: string) {
  try {
    await prisma.program.delete({
      where: { id },
    });
    revalidatePath("/admin/programs");
    revalidatePath("/programs");
    return { success: true };
  } catch (error) {
    return { success: false, error: "Failed to delete program" };
  }
}
