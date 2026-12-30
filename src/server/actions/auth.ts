"use server";

import { redirect } from "next/navigation";
import { authInputSchema } from "@/lib/validation/schemas";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  getDevelopmentAuthSessionSecret,
  isDevelopmentAuthEnabled,
  verifyDevelopmentCredentials,
} from "@/lib/auth/development";
import { setDevelopmentSession } from "@/lib/auth/development-session";

export type AuthState = { error?: string };

export async function signIn(_previous: AuthState, formData: FormData): Promise<AuthState> {
  const parsed = authInputSchema.omit({ name: true }).safeParse({ email: formData.get("email"), password: formData.get("password") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Enter a valid email and password." };
  if (isDevelopmentAuthEnabled()) {
    if (!getDevelopmentAuthSessionSecret()) {
      return { error: "Development login is missing valid server configuration. Check the CODE2MIND_DEV_* variables." };
    }
    if (!verifyDevelopmentCredentials(parsed.data)) {
      return { error: "Sign in failed. Check your email and password." };
    }
    try {
      await setDevelopmentSession(parsed.data.email);
    } catch {
      return { error: "Development login could not create a session. Check the server configuration." };
    }
    redirect("/dashboard");
  }
  let supabase;
  try { supabase = await createSupabaseServerClient(); }
  catch { return { error: "Authentication is not configured yet. Set the Supabase URL and anon key in the server environment." }; }
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) return { error: "Sign in failed. Check your email and password." };
  redirect("/dashboard");
}

export async function signUp(_previous: AuthState, formData: FormData): Promise<AuthState> {
  if (isDevelopmentAuthEnabled()) {
    return { error: "Registration is unavailable in temporary Development Login Mode." };
  }
  const parsed = authInputSchema.safeParse({ email: formData.get("email"), password: formData.get("password"), name: formData.get("name") });
  if (!parsed.success) return { error: parsed.error.issues[0]?.message ?? "Check your account details." };
  let supabase;
  try { supabase = await createSupabaseServerClient(); }
  catch { return { error: "Authentication is not configured yet. Set the Supabase URL and anon key in the server environment." }; }
  const { data, error } = await supabase.auth.signUp({ email: parsed.data.email, password: parsed.data.password, options: { data: { name: parsed.data.name } } });
  if (error) return { error: "Account creation failed. Check the details and try again." };
  if (data.session) redirect("/dashboard");
  return { error: "Check your email to confirm your account, then sign in." };
}
