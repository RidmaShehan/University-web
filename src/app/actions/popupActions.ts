"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/permissions";

export async function updatePopupSettings(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "settings", "update")) {
    redirect("/admin/popups?error=" + encodeURIComponent("Unauthorized: You do not have permission to update popup & privacy settings."));
  }

  const keys = [
    "roadblock_enabled",
    "roadblock_title",
    "roadblock_message",
    "roadblock_link",
    "roadblock_display_mode",
    "privacy_cookie_banner_enabled",
    "privacy_cookie_banner_title",
    "privacy_cookie_banner_message",
    "privacy_cookie_banner_policy_url"
  ];

  try {
    for (const key of keys) {
      let value = formData.get(key) as string | null;
      
      if (key === "roadblock_enabled" || key === "privacy_cookie_banner_enabled") {
        value = (value === "on" || value === "true") ? "true" : "false";
      }
      
      if (value !== null) {
        await prisma.setting.upsert({
          where: { key },
          update: { value },
          create: { key, value },
        });
      }
    }

    revalidatePath("/");
    revalidatePath("/admin/popups");
  } catch (e: any) {
    redirect("/admin/popups?error=" + encodeURIComponent(e.message || "Failed to update popup & privacy settings"));
  }

  redirect("/admin/popups?success=true");
}
