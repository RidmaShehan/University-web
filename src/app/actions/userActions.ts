"use server";

import bcrypt from "bcryptjs";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { SECTIONS, hasPermission } from "@/lib/permissions";

// Helper to build permissions JSON from FormData
function parsePermissionsFromForm(formData: FormData): string {
  const permissionsConfig: Record<string, Record<string, boolean>> = {};
  for (const section of SECTIONS) {
    permissionsConfig[section] = {
      read: formData.get(`perm_${section}_read`) === "on",
      create: formData.get(`perm_${section}_create`) === "on",
      update: formData.get(`perm_${section}_update`) === "on",
      delete: formData.get(`perm_${section}_delete`) === "on",
    };
  }
  return JSON.stringify(permissionsConfig);
}

export async function createUser(formData: FormData) {
  const session = await getServerSession(authOptions);
  const activeUser = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(activeUser, "users", "create")) {
    redirect("/admin/users?error=" + encodeURIComponent("Unauthorized: You do not have permission to create users."));
  }

  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const confirmPassword = formData.get("confirmPassword") as string;
  const role = formData.get("role") as string;
  const permissions = parsePermissionsFromForm(formData);

  if (!email || !password || !confirmPassword || !role) {
    redirect("/admin/users/create?error=" + encodeURIComponent("All fields are required."));
  }

  if (password !== confirmPassword) {
    redirect("/admin/users/create?error=" + encodeURIComponent("Passwords do not match."));
  }

  if (password.length < 6) {
    redirect("/admin/users/create?error=" + encodeURIComponent("Password must be at least 6 characters long."));
  }

  try {
    // Check if email already exists
    const existing = await prisma.user.findUnique({
      where: { email }
    });

    if (existing) {
      redirect("/admin/users/create?error=" + encodeURIComponent("Email is already registered."));
    }

    // Hash the password
    const hashedPassword = bcrypt.hashSync(password, 10);

    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        role: role || "ADMIN",
        permissions
      }
    });

    revalidatePath("/admin/users");
  } catch (e: any) {
    redirect("/admin/users/create?error=" + encodeURIComponent(e.message || "Failed to create user."));
  }

  redirect("/admin/users?success=created");
}

export async function editUser(formData: FormData) {
  const session = await getServerSession(authOptions);
  const activeUser = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(activeUser, "users", "update")) {
    redirect("/admin/users?error=" + encodeURIComponent("Unauthorized: You do not have permission to edit users."));
  }

  const id = formData.get("userId") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;
  const role = formData.get("role") as string;
  const permissions = parsePermissionsFromForm(formData);

  if (!id || !email || !role) {
    redirect(`/admin/users/${id}/edit?error=` + encodeURIComponent("ID, Email, and Role are required."));
  }

  try {
    // Check if email already taken by someone else
    const existing = await prisma.user.findFirst({
      where: { email, NOT: { id } }
    });

    if (existing) {
      redirect(`/admin/users/${id}/edit?error=` + encodeURIComponent("Email is already in use by another account."));
    }

    const updateData: any = {
      email,
      role,
      permissions
    };

    // If password provided, update it
    if (password && password.trim().length > 0) {
      if (password.length < 6) {
        redirect(`/admin/users/${id}/edit?error=` + encodeURIComponent("Password must be at least 6 characters long."));
      }
      updateData.password = bcrypt.hashSync(password, 10);
    }

    await prisma.user.update({
      where: { id },
      data: updateData
    });

    revalidatePath("/admin/users");
  } catch (e: any) {
    redirect(`/admin/users/${id}/edit?error=` + encodeURIComponent(e.message || "Failed to update user."));
  }

  redirect("/admin/users?success=updated");
}

export async function deleteUser(formData: FormData) {
  const session = await getServerSession(authOptions);
  const activeUser = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(activeUser, "users", "delete")) {
    redirect("/admin/users?error=" + encodeURIComponent("Unauthorized: You do not have permission to delete users."));
  }

  const userId = formData.get("userId") as string;

  if (!userId) {
    redirect("/admin/users?error=" + encodeURIComponent("User ID is required to delete."));
  }

  try {
    // Retrieve targeted user to check email
    const targetUser = await prisma.user.findUnique({
      where: { id: userId }
    });

    if (!targetUser) {
      throw new Error("User not found.");
    }

    if (targetUser.email === session?.user?.email) {
      throw new Error("You cannot delete your own active administrator account.");
    }

    await prisma.user.delete({
      where: { id: userId }
    });

    revalidatePath("/admin/users");
  } catch (e: any) {
    redirect("/admin/users?error=" + encodeURIComponent(e.message || "Failed to delete user."));
  }

  redirect("/admin/users?success=deleted");
}
