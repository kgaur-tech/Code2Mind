import Link from "next/link";
import { Database, Terminal } from "lucide-react";

export default function DatabaseSetupPage() {
  return <section className="panel" style={{ width: "min(100%,620px)", padding: "32px clamp(22px,5vw,38px)" }}>
    <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 25 }}><div style={{ width: 40, height: 40, display: "grid", placeItems: "center", borderRadius: 11, color: "var(--cyan)", background: "#45c6d81a" }}><Database size={20}/></div><div><div className="eyebrow">DATABASE SETUP REQUIRED</div><div style={{ fontSize: 12, color: "var(--muted)", marginTop: 3 }}>Authentication succeeded; workspace data needs PostgreSQL.</div></div></div>
    <h1 style={{ fontSize: 25, margin: "0 0 10px" }}>Connect a PostgreSQL database</h1>
    <p className="muted" style={{ fontSize: 13, lineHeight: 1.7, margin: "0 0 20px" }}>The workspace stores topics and concepts in PostgreSQL. Add a valid connection URL to your ignored <code className="mono">.env.local</code> file, then restart the development server.</p>
    <div className="panel" style={{ background: "#0e121a", padding: 16, marginBottom: 12 }}><div className="label">Application connection</div><code className="mono" style={{ fontSize: 12, color: "#b9b0ff" }}>DATABASE_URL=postgresql://…</code></div>
    <div className="panel" style={{ background: "#0e121a", padding: 16, marginBottom: 20 }}><div className="label">Migration connection</div><code className="mono" style={{ fontSize: 12, color: "#b9b0ff" }}>DIRECT_URL=postgresql://…</code><p className="muted" style={{ fontSize: 11, margin: "9px 0 0" }}>Set this direct connection URL to apply Prisma migrations.</p></div>
    <p style={{ display: "flex", alignItems: "center", gap: 7, color: "var(--muted)", fontSize: 11, margin: "0 0 20px" }}><Terminal size={14}/> Run <code className="mono">npm run db:deploy</code> after configuring both URLs.</p>
    <Link href="/login" className="btn focus-ring">Return to sign in</Link>
  </section>;
}
