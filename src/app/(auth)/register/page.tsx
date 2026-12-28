import Link from "next/link";
import { BrainCircuit } from "lucide-react";
import { AuthForm } from "@/components/auth-form";

export default function RegisterPage() {
  return <section className="panel" style={{ width: "min(100%,430px)", padding: "37px 38px" }}><Link href="/" style={{ display: "flex", gap: 10, alignItems: "center", marginBottom: 34 }}><BrainCircuit color="var(--accent)"/><strong>Code2Mind</strong></Link><div className="eyebrow">START YOUR WORKSPACE</div><h1 style={{ fontSize: 27, margin: "9px 0 7px" }}>Create your account</h1><p className="muted" style={{ fontSize: 13, margin: "0 0 24px" }}>Your personal space to learn, understand, and practice.</p><AuthForm mode="register"/></section>;
}
