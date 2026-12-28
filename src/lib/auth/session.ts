import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function getCurrentUser() {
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
