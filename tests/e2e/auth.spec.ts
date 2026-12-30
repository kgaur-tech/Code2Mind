import { expect, test } from "@playwright/test";

test("unauthenticated users are sent to sign in", async ({ page }) => {
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login$/);
  await expect(page.getByRole("heading", { name: "Welcome back" })).toBeVisible();
});

test("login page explains the authentication action", async ({ page }) => {
  await page.goto("/login");
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.getByLabel("Password")).toBeVisible();
  await expect(page.getByRole("button", { name: "Sign in" })).toBeEnabled();
});

test("invalid login credentials show an error instead of opening the workspace", async ({ page }) => {
  await page.goto("/login");
  await page.getByLabel("Email").fill("incorrect@example.local");
  await page.getByLabel("Password").fill("not-the-development-password");
  await page.getByRole("button", { name: "Sign in" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await expect(page).toHaveURL(/\/login$/);
});

test("database setup page gives actionable configuration steps", async ({ page }) => {
  await page.goto("/setup/database");
  await expect(page.getByRole("heading", { name: "Connect a PostgreSQL database" })).toBeVisible();
  await expect(page.getByText("DATABASE_URL=postgresql://…")).toBeVisible();
  await expect(page.getByText("DIRECT_URL=postgresql://…")).toBeVisible();
});
