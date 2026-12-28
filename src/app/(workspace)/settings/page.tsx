import { requireUser } from "@/lib/auth/session";

export default async function SettingsPage() {
  const user = await requireUser();
  return <><div className="eyebrow">ACCOUNT</div><h1 style={{ fontSize: 30, margin: "8px 0 5px" }}>Settings</h1><p className="muted" style={{ fontSize: 13, margin: "0 0 22px" }}>Your personal workspace account details.</p><section className="panel" style={{ maxWidth: 620, padding: 22 }}><div style={{ fontSize: 13, fontWeight: 800 }}>Profile</div><div style={{ marginTop: 18 }}><div className="label">Email</div><div className="muted" style={{ fontSize: 13 }}>{user.email}</div></div><div style={{ marginTop: 16 }}><div className="label">Name</div><div className="muted" style={{ fontSize: 13 }}>{user.name || "Not provided"}</div></div><p className="muted" style={{ fontSize: 11, borderTop: "1px solid var(--border)", paddingTop: 15, marginTop: 20 }}>Profile editing is not part of Phase 1. Authentication is managed by Supabase.</p></section></>;
}
