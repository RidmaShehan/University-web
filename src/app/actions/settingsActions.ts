"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/permissions";

export async function updateSettings(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  if (!hasPermission(user, "settings", "update")) {
    redirect("/admin/settings?error=" + encodeURIComponent("Unauthorized: You do not have permission to update settings."));
  }

  const keys = [
    "name", "shortName", "email", "phone", "address",
    "contact_hero_title", "contact_hero_subtitle", "contact_cards", "contact_intl_offices", "contact_tech_support_phone",
    "apply_url", "apply_enabled", "contact_map_query", "currency_code",
    "about_hero_title", "about_hero_subtitle", "about_hero_image",
    "about_md_title", "about_md_name", "about_md_role",
    "about_md_message_1", "about_md_message_2", "about_md_message_3",
    "about_md_experience", "about_md_image",
    "about_history_title", "about_history_text_1", "about_history_text_2",
    "about_values_title", "about_values_list",
    "about_leadership_title", "about_leadership_subtitle", "about_leadership_members",
    "about_facilities_title", "about_facilities_subtitle", "about_facilities_list",
    "about_cta_title", "about_cta_text", "about_cta_prospectus_label", "about_cta_prospectus_url",
    "about_cta_info_label", "about_cta_info_url"
  ];

  try {
    for (const key of keys) {
      let value = formData.get(key) as string | null;
      
      if (key === "apply_enabled") {
        // Fallback for unchecked checkbox in HTML form data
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
    revalidatePath("/admin/settings");
  } catch (e: any) {
    redirect("/admin/settings?error=" + encodeURIComponent(e.message || "Failed to update settings"));
  }

  redirect("/admin/settings?success=true");
}
