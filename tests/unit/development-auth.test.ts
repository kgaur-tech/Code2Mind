import { describe, expect, it } from "vitest";
import {
  createDevelopmentSessionToken,
  isDevelopmentAuthEnabled,
  validateDevelopmentSessionToken,
  verifyDevelopmentCredentials,
  type DevelopmentAuthEnvironment,
} from "@/lib/auth/development";
import { DEVELOPMENT_SESSION_COOKIE } from "@/lib/auth/constants";
import {
  deleteDevelopmentSessionCookie,
  getDevelopmentSessionCookieOptions,
} from "@/lib/auth/development-cookie";
import { hasDatabaseUrl } from "@/lib/db/config";

const testSessionSecret = "test-only-session-secret-with-enough-length";
const testEmail = "dev-test@example.local";
const testPassword = "test-only-development-password";
const enabledEnvironment: DevelopmentAuthEnvironment = {
  NODE_ENV: "development",
  CODE2MIND_DEV_AUTH: "true",
  CODE2MIND_DEV_EMAIL: testEmail,
  CODE2MIND_DEV_PASSWORD: testPassword,
  CODE2MIND_DEV_SESSION_SECRET: testSessionSecret,
};

describe("temporary Development Login Mode", () => {
  it("accepts the configured fixed credentials only when explicitly enabled in development", () => {
    expect(verifyDevelopmentCredentials({ email: testEmail, password: testPassword }, enabledEnvironment)).toBe(true);
    expect(verifyDevelopmentCredentials({ email: testEmail.toUpperCase(), password: testPassword }, enabledEnvironment)).toBe(true);
  });

  it("rejects invalid email or password", () => {
    expect(verifyDevelopmentCredentials({ email: "wrong@example.local", password: testPassword }, enabledEnvironment)).toBe(false);
    expect(verifyDevelopmentCredentials({ email: testEmail, password: "wrong-password" }, enabledEnvironment)).toBe(false);
  });

  it("validates a signed session and rejects tampering and expiration", () => {
    const now = Date.UTC(2026, 11, 31, 12);
    const token = createDevelopmentSessionToken(testEmail, testSessionSecret, now);
    expect(validateDevelopmentSessionToken(token, enabledEnvironment, now)?.email).toBe(testEmail);
    expect(validateDevelopmentSessionToken(`${token}x`, enabledEnvironment, now)).toBeNull();
    expect(validateDevelopmentSessionToken(token, enabledEnvironment, now + 8 * 60 * 60 * 1000)).toBeNull();
  });

  it("rejects sessions when the feature flag is disabled", () => {
    const token = createDevelopmentSessionToken(testEmail, testSessionSecret, Date.UTC(2026, 11, 31));
    expect(validateDevelopmentSessionToken(token, { ...enabledEnvironment, CODE2MIND_DEV_AUTH: "false" }, Date.UTC(2026, 11, 31))).toBeNull();
    expect(isDevelopmentAuthEnabled({ ...enabledEnvironment, CODE2MIND_DEV_AUTH: "false" })).toBe(false);
  });

  it("rejects development credentials and sessions in production", () => {
    const productionEnvironment = { ...enabledEnvironment, NODE_ENV: "production" };
    const token = createDevelopmentSessionToken(testEmail, testSessionSecret, Date.UTC(2026, 11, 31));
    expect(isDevelopmentAuthEnabled(productionEnvironment)).toBe(false);
    expect(verifyDevelopmentCredentials({ email: testEmail, password: testPassword }, productionEnvironment)).toBe(false);
    expect(validateDevelopmentSessionToken(token, productionEnvironment, Date.UTC(2026, 11, 31))).toBeNull();
  });

  it("clears the development cookie on logout", () => {
    const deletedCookies: string[] = [];
    deleteDevelopmentSessionCookie({ delete: (name) => deletedCookies.push(name) });
    expect(deletedCookies).toEqual([DEVELOPMENT_SESSION_COOKIE]);
  });

  it("uses an HttpOnly SameSite cookie with an eight-hour expiry and Secure in production", () => {
    const now = Date.UTC(2026, 11, 31, 12);
    const developmentOptions = getDevelopmentSessionCookieOptions("development", now);
    const productionOptions = getDevelopmentSessionCookieOptions("production", now);
    expect(developmentOptions.httpOnly).toBe(true);
    expect(developmentOptions.sameSite).toBe("lax");
    expect(developmentOptions.maxAge).toBe(8 * 60 * 60);
    expect(developmentOptions.expires.getTime()).toBe(now + 8 * 60 * 60 * 1000);
    expect(developmentOptions.secure).toBe(false);
    expect(productionOptions.secure).toBe(true);
  });

  it("accepts only configured PostgreSQL URLs for workspace database access", () => {
    expect(hasDatabaseUrl("postgresql://dev:dev@localhost:5432/code2mind")).toBe(true);
    expect(hasDatabaseUrl("postgres://dev:dev@localhost:5432/code2mind")).toBe(true);
    expect(hasDatabaseUrl()).toBe(false);
    expect(hasDatabaseUrl("")).toBe(false);
    expect(hasDatabaseUrl("https://database.example.local")).toBe(false);
  });
});
