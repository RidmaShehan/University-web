"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/permissions";

export async function createDepartment(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "departments", "create")) {
    redirect("/admin/departments?error=" + encodeURIComponent("Unauthorized: You do not have permission to create departments."));
  }

  const name = formData.get("name") as string;
  const slug = formData.get("slug") as string;
  const status = formData.get("status") as string;

  if (!name || !slug) {
    redirect("/admin/departments/create?error=" + encodeURIComponent("Name and Slug are required."));
  }

  try {
    await prisma.department.create({
      data: {
        name,
        slug,
        status: status || "ACTIVE",
      },
    });

    revalidatePath("/admin/departments");
    revalidatePath("/departments");
  } catch (e: any) {
    redirect("/admin/departments/create?error=" + encodeURIComponent(e.message || "Failed to create department"));
  }

  redirect("/admin/departments?success=created");
}
