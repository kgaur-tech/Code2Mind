import { ArrowRight, Binary } from "lucide-react";
import { SpotlightCard } from "@/components/spotlight-card";

export default function VisualizationPage() {
  return (
    <div className="content-reveal">
      <div className="eyebrow">VISUALIZATION STUDIO</div>
      <h1 style={{ fontSize: 31, margin: "8px 0 6px" }}>
        Explore an algorithm
      </h1>
      <p className="muted" style={{ fontSize: 13, margin: "0 0 23px" }}>
        Run a real execution trace and follow the algorithm&apos;s decisions.
      </p>
      <SpotlightCard
        href="/visualization/binary-search"
        className="panel focus-ring"
        style={{
          display: "flex",
          alignItems: "center",
          gap: 15,
          padding: 20,
          maxWidth: 560,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: "#8b7cff20",
            color: "#b5adff",
            display: "grid",
            placeItems: "center",
          }}
        >
          <Binary size={22} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontWeight: 800 }}>Binary Search</div>
          <div className="muted" style={{ fontSize: 12, marginTop: 4 }}>
            Sorted arrays · O(log n) time · O(1) space
          </div>
        </div>
        <ArrowRight size={17} color="var(--muted)" />
      </SpotlightCard>
    </div>
  );
}
