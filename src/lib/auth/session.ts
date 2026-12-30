import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { getDevelopmentSession } from "@/lib/auth/development-session";
import { DEVELOPMENT_USER_ID } from "@/lib/auth/constants";
import { hasDatabaseUrl } from "@/lib/db/config";

export async function getCurrentUser() {
  const developmentSession = await getDevelopmentSession();
  if (developmentSession) {
    return { id: DEVELOPMENT_USER_ID, email: developmentSession.email, name: "Development User" };
  }
  let supabase;
  try { supabase = await createSupabaseServerClient(); }
  catch { return null; }
  const { data: { user }, error } = await supabase.auth.getUser();
  if (error || !user?.email) return null;
  const name = typeof user.user_metadata.name === "string" ? user.user_metadata.name : null;
  return { id: user.id, email: user.email, name };
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  if (!hasDatabaseUrl()) redirect("/setup/database");
  return prisma.user.upsert({
    where: { id: user.id },
    create: { id: user.id, email: user.email, name: user.name },
    update: { email: user.email, name: user.name },
  });
}
