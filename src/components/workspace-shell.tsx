import Link from "next/link";
import { redirect } from "next/navigation";
import {
  Activity,
  BrainCircuit,
  CircleHelp,
  Command,
  LogOut,
  Settings2,
} from "lucide-react";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  clearDevelopmentSession,
  hasDevelopmentSessionCookie,
} from "@/lib/auth/development-session";
import { isDevelopmentAuthEnabled } from "@/lib/auth/development";
import { WorkspaceNavigation } from "@/components/workspace-navigation";

async function signOut() {
  "use server";
  const developmentMode = isDevelopmentAuthEnabled();
  const hasDevelopmentCookie = await hasDevelopmentSessionCookie();
  if (developmentMode && hasDevelopmentCookie) {
    await clearDevelopmentSession();
    if (
      process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
    ) {
      try {
        const supabase = await createSupabaseServerClient();
        await supabase.auth.signOut();
      } catch {
        // The development cookie is already cleared; Supabase is optional in this mode.
      }
    }
    redirect("/login");
  }
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/login");
}

export function WorkspaceShell({
  children,
  email,
}: {
  children: React.ReactNode;
  email: string;
}) {
  return (
    <div
      className="workspace-grid"
      style={{
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: "248px minmax(0,1fr)",
      }}
    >
      <aside
        style={{
          borderRight: "1px solid var(--border)",
          background: "#10131a",
          padding: "23px 15px",
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: 0,
          height: "100vh",
        }}
      >
        <Link
          href="/dashboard"
          className="focus-ring"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 11,
            padding: "2px 8px 28px",
          }}
        >
          <div
            style={{
              width: 35,
              height: 35,
              borderRadius: 10,
              display: "grid",
              placeItems: "center",
              background: "linear-gradient(145deg,#8b7cff,#45c6d8)",
              color: "#0b0d12",
            }}
          >
            <BrainCircuit size={21} />
          </div>
          <span>
            <strong
              style={{ display: "block", fontSize: 15, letterSpacing: ".02em" }}
            >
              Code2Mind
            </strong>
            <small className="muted" style={{ fontSize: 10 }}>
              LEARNING WORKSPACE
            </small>
          </span>
        </Link>
        <div className="eyebrow" style={{ padding: "0 10px 9px" }}>
          Workspace
        </div>
        <WorkspaceNavigation />
        <div className="eyebrow" style={{ padding: "25px 10px 9px" }}>
          Coming later
        </div>
        {["Problem Lab", "Revision", "Progress"].map((label) => (
          <div
            key={label}
            title="Planned for a future phase"
            style={{
              display: "flex",
              gap: 11,
              alignItems: "center",
              padding: "9px 11px",
              color: "#687183",
              fontSize: 13,
            }}
          >
            <CircleHelp size={16} />
            {label}
            <span
              style={{
                marginLeft: "auto",
                font: "10px 'JetBrains Mono'",
                color: "#60697a",
              }}
            >
              PLANNED
            </span>
          </div>
        ))}
        <div style={{ marginTop: "auto" }}>
          <Link
            href="/settings"
            className="focus-ring"
            style={{
              display: "flex",
              gap: 11,
              alignItems: "center",
              padding: "11px",
              color: "var(--muted)",
              fontSize: 13,
            }}
          >
            <Settings2 size={16} />
            Settings
          </Link>
          <div
            style={{
              borderTop: "1px solid var(--border)",
              padding: "15px 7px 0",
              display: "flex",
              alignItems: "center",
              gap: 9,
            }}
          >
            <div
              style={{
                width: 31,
                height: 31,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                background: "#273044",
                color: "#c4ccdb",
                fontSize: 12,
                fontWeight: 800,
              }}
            >
              {email[0]?.toUpperCase()}
            </div>
            <div style={{ overflow: "hidden", flex: 1 }}>
              <div
                style={{
                  fontSize: 11,
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {email}
              </div>
              <div className="muted" style={{ fontSize: 10 }}>
                Personal workspace
              </div>
            </div>
            <form action={signOut}>
              <button
                className="focus-ring"
                aria-label="Sign out"
                title="Sign out"
                style={{
                  display: "grid",
                  placeItems: "center",
                  border: 0,
                  color: "var(--muted)",
                  background: "transparent",
                  padding: 7,
                }}
              >
                <LogOut size={16} />
              </button>
            </form>
          </div>
        </div>
      </aside>
      <div style={{ minWidth: 0 }}>
        <header
          style={{
            height: 62,
            borderBottom: "1px solid #252d3a99",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 36px",
          }}
        >
          <div
            className="muted"
            style={{
              fontSize: 12,
              display: "flex",
              alignItems: "center",
              gap: 8,
            }}
          >
            <Command size={14} /> Your private learning space
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              fontSize: 11,
              color: "var(--muted)",
            }}
          >
            <Activity size={14} color="var(--success)" /> Session active
          </div>
        </header>
        <main
          style={{
            maxWidth: 1320,
            margin: "0 auto",
            padding: "36px clamp(20px,4vw,55px) 64px",
          }}
        >
          {children}
        </main>
      </div>
    </div>
  );
}
