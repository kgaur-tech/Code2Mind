import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getDevelopmentSession } from "@/lib/auth/development-session";
import { DEVELOPMENT_USER_ID } from "@/lib/auth/constants";

export async function getCurrentUser() {
  const developmentSession = await getDevelopmentSession();
  if (developmentSession) {
    return prisma.user.upsert({
      where: { id: DEVELOPMENT_USER_ID },
      create: { id: DEVELOPMENT_USER_ID, email: developmentSession.email, name: "Development User" },
      update: { email: developmentSession.email, name: "Development User" },
    });
  }
  let supabase;
  try { supabase = await createSupabaseServerClient(); }
  catch { return null; }
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user?.email) return null;
  return prisma.user.upsert({
    where: { id: user.id },
    create: { id: user.id, email: user.email, name: user.user_metadata.name ?? null },
    update: { email: user.email, name: user.user_metadata.name ?? null },
  });
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}
