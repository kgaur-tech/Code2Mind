"use client";

import Link from "next/link";
import type { CSSProperties, PointerEvent, ReactNode } from "react";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  style?: CSSProperties;
};

function updatePointer(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse") return;
  const bounds = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty(
    "--pointer-x",
    `${event.clientX - bounds.left}px`,
  );
  event.currentTarget.style.setProperty(
    "--pointer-y",
    `${event.clientY - bounds.top}px`,
  );
}

function resetPointer(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--pointer-x", "50%");
  event.currentTarget.style.setProperty("--pointer-y", "50%");
}

export function SpotlightCard({
  children,
  className = "",
  href,
  style,
}: SpotlightCardProps) {
  const classes = `spotlight-card ${className}`.trim();

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
        style={style}
        onPointerMove={updatePointer}
        onPointerLeave={resetPointer}
      >
        {children}
      </Link>
    );
  }

  return (
    <div
      className={classes}
      style={style}
      onPointerMove={updatePointer}
      onPointerLeave={resetPointer}
    >
      {children}
    </div>
  );
}
