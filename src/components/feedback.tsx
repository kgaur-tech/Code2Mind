export function EmptyState({ title, detail, action }: { title: string; detail: string; action?: React.ReactNode }) {
  return <div className="panel" style={{ padding: 32, textAlign: "center" }}><div style={{ fontSize: 15, fontWeight: 800 }}>{title}</div><p className="muted" style={{ fontSize: 13, margin: "8px auto 18px", maxWidth: 430 }}>{detail}</p>{action}</div>;
}

export function Notice({ error, success }: { error?: string; success?: string }) {
  const message = error ?? success;
  if (!message) return null;
  return <p role={error ? "alert" : "status"} style={{ color: error ? "var(--error)" : "var(--success)", fontSize: 13 }}>{message}</p>;
}
