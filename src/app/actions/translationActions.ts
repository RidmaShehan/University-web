"use server";

import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { hasPermission } from "@/lib/permissions";
import { LOCALES } from "@/lib/translations";

export async function upsertTranslation(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  // Enforce settings modification permissions
  if (!hasPermission(user, "settings", "update")) {
    redirect("/admin/translations?error=" + encodeURIComponent("Unauthorized: You do not have permission to modify settings."));
  }

  const key = formData.get("key") as string;
  
  if (!key || key.trim().length === 0) {
    redirect("/admin/translations/create?error=" + encodeURIComponent("Translation key is required."));
  }

  try {
    for (const locale of LOCALES) {
      const value = (formData.get(`val_${locale}`) as string) || "";
      
      await prisma.translation.upsert({
        where: {
          locale_key: {
            locale,
            key
          }
        },
        update: { value },
        create: { locale, key, value }
      });
    }

    revalidatePath("/admin/translations");
  } catch (e: any) {
    redirect(`/admin/translations/create?error=` + encodeURIComponent(e.message || "Failed to save translations."));
  }

  redirect("/admin/translations?success=saved");
}

export async function deleteTranslation(formData: FormData) {
  const session = await getServerSession(authOptions);
  const user = session?.user?.email 
    ? await prisma.user.findUnique({ where: { email: session.user.email } }) 
    : null;

  // Enforce settings deletion permissions
  if (!hasPermission(user, "settings", "delete")) {
    redirect("/admin/translations?error=" + encodeURIComponent("Unauthorized: You do not have permission to delete translation items."));
  }

  const key = formData.get("key") as string;

  if (!key) {
    redirect("/admin/translations?error=" + encodeURIComponent("Key is required to delete."));
  }

  try {
    await prisma.translation.deleteMany({
      where: { key }
    });

    revalidatePath("/admin/translations");
  } catch (e: any) {
    redirect("/admin/translations?error=" + encodeURIComponent(e.message || "Failed to delete translations."));
  }

  redirect("/admin/translations?success=deleted");
}
