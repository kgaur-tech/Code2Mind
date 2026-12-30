import { cookies } from "next/headers";
import { DEVELOPMENT_SESSION_COOKIE } from "@/lib/auth/constants";
import {
  createDevelopmentSessionToken,
  getDevelopmentAuthSessionSecret,
  isDevelopmentAuthEnabled,
  validateDevelopmentSessionToken,
  type DevelopmentSession,
} from "@/lib/auth/development";
import {
  deleteDevelopmentSessionCookie,
  getDevelopmentSessionCookieOptions,
} from "@/lib/auth/development-cookie";

export async function getDevelopmentSession(): Promise<DevelopmentSession | null> {
  if (!isDevelopmentAuthEnabled()) return null;
  const cookieStore = await cookies();
  const token = cookieStore.get(DEVELOPMENT_SESSION_COOKIE)?.value;
  if (!token) return null;
  return validateDevelopmentSessionToken(token);
}

export async function setDevelopmentSession(email: string): Promise<void> {
  const secret = getDevelopmentAuthSessionSecret();
  if (!secret) throw new Error("Development authentication is not configured correctly.");
  const cookieStore = await cookies();
  const token = createDevelopmentSessionToken(email, secret);
  cookieStore.set(DEVELOPMENT_SESSION_COOKIE, token, getDevelopmentSessionCookieOptions(process.env.NODE_ENV ?? "development"));
}

export async function clearDevelopmentSession(): Promise<void> {
  const cookieStore = await cookies();
  deleteDevelopmentSessionCookie(cookieStore);
}

export async function hasDevelopmentSessionCookie(): Promise<boolean> {
  const cookieStore = await cookies();
  return cookieStore.has(DEVELOPMENT_SESSION_COOKIE);
}
