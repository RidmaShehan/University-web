import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { AdminShell } from "@/components/admin-shell";
import { ProfileForm } from "@/components/admin/profile-form";

export default async function AdminProfilePage() {
  const session = await getServerSession(authOptions);
  
  if (!session?.user?.email) {
    redirect("/admin/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  });

  if (!user) {
    redirect("/admin/login");
  }

  // Format initial user data safely
  const initialUser = {
    email: user.email,
    name: user.name,
    avatar: user.avatar,
    role: user.role
  };

  return (
    <AdminShell 
      title="My Profile" 
      activeHref="/admin/profile"
      eyebrow="Account Settings"
    >
      <ProfileForm initialUser={initialUser} />
    </AdminShell>
  );
}
