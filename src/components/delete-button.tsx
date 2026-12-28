"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deleteConcept } from "@/server/actions/concepts";
import { deleteTopic } from "@/server/actions/topics";

export function DeleteButton({ kind, id, label }: { kind: "topic" | "concept"; id: string; label: string }) {
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState("");
  const router = useRouter();
  return <div><button className="btn btn-danger" disabled={pending} onClick={() => { const detail = kind === "topic" ? " All concepts and child topics inside it will also be deleted." : ""; if (!window.confirm(`Delete “${label}”?${detail} This cannot be undone.`)) return; startTransition(async () => { const result = kind === "topic" ? await deleteTopic(id) : await deleteConcept(id); setError(result.error ?? ""); if (!result.error) { if (kind === "topic") router.push("/topics"); else router.push("/dashboard"); router.refresh(); } }); }}>{pending ? "Deleting…" : "Delete"}</button>{error && <p role="alert" style={{ color: "var(--error)", fontSize: 12 }}>{error}</p>}</div>;
}
