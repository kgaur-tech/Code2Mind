"use client";

import Link from "next/link";
import { useActionState } from "react";
import { signIn, signUp } from "@/server/actions/auth";

export function AuthForm({ mode }: { mode: "login" | "register" }) {
  const action = mode === "login" ? signIn : signUp;
  const [state, formAction, pending] = useActionState(action, {});
  return <form action={formAction} style={{ display: "grid", gap: 16 }}>
    {mode === "register" && <div><label className="label" htmlFor="name">Name</label><input className="field" id="name" name="name" autoComplete="name" required maxLength={80}/></div>}
    <div><label className="label" htmlFor="email">Email</label><input className="field" id="email" name="email" type="email" autoComplete="email" required/></div>
    <div><label className="label" htmlFor="password">Password</label><input className="field" id="password" name="password" type="password" minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} required/></div>
    {state.error && <p role="alert" style={{ color: "var(--error)", fontSize: 13, margin: 0 }}>{state.error}</p>}
    <button className="btn btn-primary focus-ring" disabled={pending} style={{ width: "100%", marginTop: 5 }}>{pending ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}</button>
    <p className="muted" style={{ textAlign: "center", fontSize: 12, margin: "4px 0 0" }}>{mode === "login" ? "New to Code2Mind? " : "Already have an account? "}<Link href={mode === "login" ? "/register" : "/login"} style={{ color: "#b9b0ff", fontWeight: 700 }}>{mode === "login" ? "Create an account" : "Sign in"}</Link></p>
  </form>;
}
