import {
  DEVELOPMENT_SESSION_COOKIE,
  DEVELOPMENT_SESSION_TTL_SECONDS,
} from "@/lib/auth/constants";

export interface DevelopmentCookieOptions {
  httpOnly: true;
  secure: boolean;
  sameSite: "lax";
  path: "/";
  maxAge: number;
  expires: Date;
}

export interface CookieDeletionTarget {
  delete(name: string): void;
}

export function deleteDevelopmentSessionCookie(cookieStore: CookieDeletionTarget): void {
  cookieStore.delete(DEVELOPMENT_SESSION_COOKIE);
}

export function getDevelopmentSessionCookieOptions(nodeEnvironment: string, now = Date.now()): DevelopmentCookieOptions {
  return {
    httpOnly: true,
    secure: nodeEnvironment === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DEVELOPMENT_SESSION_TTL_SECONDS,
    expires: new Date(now + DEVELOPMENT_SESSION_TTL_SECONDS * 1000),
  };
}
