"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function updateProfile(prevState: any, formData: FormData) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) {
    return { error: "Not authenticated" };
  }

  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const avatar = formData.get("avatar") as string;
  const password = formData.get("password") as string;

  if (!email || email.trim() === "") {
    return { error: "Email cannot be empty" };
  }

  try {
    const currentUser = await prisma.user.findUnique({
      where: { email: session.user.email }
    });

    if (!currentUser) {
      return { error: "Active admin user session not found" };
    }

    const data: any = {
      name: name || "Admin User",
      email: email.trim(),
      avatar: avatar || "https://i.pravatar.cc/150?u=admin"
    };

    if (password && password.trim().length > 0) {
      if (password.length < 6) {
        return { error: "Password must be at least 6 characters long" };
      }
      data.password = await bcrypt.hash(password, 10);
    }

    // Verify email uniqueness if changed
    if (email.trim() !== currentUser.email) {
      const emailConflict = await prisma.user.findUnique({
        where: { email: email.trim() }
      });
      if (emailConflict) {
        return { error: "Email address is already in use by another user" };
      }
    }

    await prisma.user.update({
      where: { id: currentUser.id },
      data
    });

    // Revalidate paths to load new session details
    revalidatePath("/admin");
    revalidatePath("/admin/profile");
    
    return { success: true };
  } catch (err: any) {
    return { error: err.message || "Failed to update profile settings" };
  }
}
