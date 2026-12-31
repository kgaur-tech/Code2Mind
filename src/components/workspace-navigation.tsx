"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, Boxes, LayoutDashboard, Waypoints } from "lucide-react";

const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/topics", label: "Learning workspace", icon: BookOpen },
  { href: "/topics", label: "Topics", icon: Boxes },
  { href: "/visualization", label: "Visualization studio", icon: Waypoints },
];

function isActiveLink(pathname: string, label: string, href: string) {
  if (label === "Learning workspace") return false;
  if (href === "/dashboard") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function WorkspaceNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main navigation" style={{ display: "grid", gap: 4 }}>
      {links.map(({ href, label, icon: Icon }) => {
        const active = isActiveLink(pathname, label, href);
        return (
          <Link
            key={label}
            href={href}
            className="workspace-nav-link focus-ring"
            aria-current={active ? "page" : undefined}
            style={{
              display: "flex",
              gap: 11,
              alignItems: "center",
              padding: "10px 11px",
              borderRadius: 9,
              background: active ? "#8b7cff16" : "transparent",
              color: active ? "#b9b0ff" : "var(--muted)",
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            <Icon size={16} />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
