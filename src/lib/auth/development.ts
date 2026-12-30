import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { DEVELOPMENT_SESSION_TTL_SECONDS } from "@/lib/auth/constants";

export interface DevelopmentAuthEnvironment {
  NODE_ENV?: string;
  CODE2MIND_DEV_AUTH?: string;
  CODE2MIND_DEV_EMAIL?: string;
  CODE2MIND_DEV_PASSWORD?: string;
  CODE2MIND_DEV_SESSION_SECRET?: string;
}

const credentialsSchema = z.object({
  email: z.string().trim().email().transform((email) => email.toLowerCase()),
  password: z.string().min(1),
  sessionSecret: z.string().min(32),
});

const sessionPayloadSchema = z.object({
  email: z.string().email(),
  issuedAt: z.number().int().positive(),
  expiresAt: z.number().int().positive(),
});

export interface DevelopmentSession {
  email: string;
  issuedAt: number;
  expiresAt: number;
}

function developmentConfiguration(environment: DevelopmentAuthEnvironment) {
  const parsed = credentialsSchema.safeParse({
    email: environment.CODE2MIND_DEV_EMAIL,
    password: environment.CODE2MIND_DEV_PASSWORD,
    sessionSecret: environment.CODE2MIND_DEV_SESSION_SECRET,
  });
  return parsed.success ? parsed.data : null;
}

export function getDevelopmentAuthSessionSecret(environment: DevelopmentAuthEnvironment = process.env): string | null {
  if (!isDevelopmentAuthEnabled(environment)) return null;
  return developmentConfiguration(environment)?.sessionSecret ?? null;
}

export function isDevelopmentAuthEnabled(environment: DevelopmentAuthEnvironment = process.env): boolean {
  return environment.NODE_ENV === "development" && environment.CODE2MIND_DEV_AUTH === "true";
}

function secureStringEqual(left: string, right: string): boolean {
  const leftDigest = createHash("sha256").update(left, "utf8").digest();
  const rightDigest = createHash("sha256").update(right, "utf8").digest();
  return timingSafeEqual(leftDigest, rightDigest);
}

export function verifyDevelopmentCredentials(
  input: { email: string; password: string },
  environment: DevelopmentAuthEnvironment = process.env,
): boolean {
  if (!isDevelopmentAuthEnabled(environment)) return false;
  const configuration = developmentConfiguration(environment);
  if (!configuration) return false;

  const emailMatches = secureStringEqual(input.email.trim().toLowerCase(), configuration.email);
  const passwordMatches = secureStringEqual(input.password, configuration.password);
  return emailMatches && passwordMatches;
}

function sign(encodedPayload: string, secret: string): string {
  return createHmac("sha256", secret).update(encodedPayload).digest("base64url");
}

export function createDevelopmentSessionToken(email: string, secret: string, now = Date.now()): string {
  const issuedAt = Math.floor(now / 1000);
  const payload: DevelopmentSession = {
    email: email.trim().toLowerCase(),
    issuedAt,
    expiresAt: issuedAt + DEVELOPMENT_SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  return `${encodedPayload}.${sign(encodedPayload, secret)}`;
}

export function validateDevelopmentSessionToken(
  token: string,
  environment: DevelopmentAuthEnvironment = process.env,
  now = Date.now(),
): DevelopmentSession | null {
  if (!isDevelopmentAuthEnabled(environment)) return null;
  const configuration = developmentConfiguration(environment);
  if (!configuration) return null;

  const [encodedPayload, signature, extraPart] = token.split(".");
  if (!encodedPayload || !signature || extraPart !== undefined) return null;
  const expectedSignature = sign(encodedPayload, configuration.sessionSecret);
  if (!secureStringEqual(signature, expectedSignature)) return null;

  try {
    const payloadValue: unknown = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    const parsed = sessionPayloadSchema.safeParse(payloadValue);
    if (!parsed.success) return null;
    const currentTime = Math.floor(now / 1000);
    const lifetime = parsed.data.expiresAt - parsed.data.issuedAt;
    if (parsed.data.email !== configuration.email || parsed.data.issuedAt > currentTime + 30) return null;
    if (lifetime !== DEVELOPMENT_SESSION_TTL_SECONDS || parsed.data.expiresAt <= currentTime) return null;
    return parsed.data;
  } catch {
    return null;
  }
}
