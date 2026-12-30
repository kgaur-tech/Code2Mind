import Link from "next/link";
import { BrainCircuit, LockKeyhole } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { isDevelopmentAuthEnabled } from "@/lib/auth/development";

export default function LoginPage() {
  const authLabel = isDevelopmentAuthEnabled() ? "Temporary Development Login Mode" : "Secured with Supabase Auth";
  return <section className="panel" style={{ width: "min(100%,430px)", padding: "37px 38px" }}><Link href="/" style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 34 }}><BrainCircuit color="var(--accent)"/><strong>Code2Mind</strong></Link><div className="eyebrow">YOUR DSA WORKSPACE</div><h1 style={{ fontSize: 27, margin: "9px 0 7px" }}>Welcome back</h1><p className="muted" style={{ fontSize: 13, margin: "0 0 24px" }}>Sign in and pick up where your thinking left off.</p><AuthForm mode="login"/><div style={{ marginTop: 23, paddingTop: 16, borderTop: "1px solid var(--border)", display: "flex", gap: 8, color: "var(--muted)", fontSize: 10, alignItems: "center" }}><LockKeyhole size={13}/> {authLabel}</div></section>;
}
