import Link from "next/link";
import { ArrowRight, BookOpen, Plus } from "lucide-react";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { EmptyState } from "@/components/feedback";
import { SpotlightCard } from "@/components/spotlight-card";

export default async function TopicsPage() {
  const user = await requireUser();
  const topics = await prisma.topic.findMany({
    where: { userId: user.id },
    orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
    include: { _count: { select: { concepts: true } } },
  });
  const topicList: {
    id: string;
    name: string;
    description: string | null;
    _count: { concepts: number };
  }[] = topics;
  return (
    <div className="content-reveal">
      <div className="page-heading" style={{ marginBottom: 24 }}>
        <div>
          <div className="eyebrow">LEARNING WORKSPACE</div>
          <h1 style={{ margin: "8px 0 0", fontSize: 30 }}>Topics</h1>
        </div>
        <div className="page-actions">
          <Link className="btn btn-primary" href="/topics/new">
            <Plus size={15} /> New topic
          </Link>
        </div>
      </div>
      {topicList.length ? (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill,minmax(250px,1fr))",
            gap: 13,
          }}
        >
          {topicList.map((topic) => (
            <SpotlightCard
              key={topic.id}
              href={`/topics/${topic.id}`}
              className="panel focus-ring"
              style={{
                padding: 20,
                minHeight: 140,
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between" }}>
                <BookOpen size={18} color="var(--accent)" />
                <ArrowRight size={15} color="var(--muted)" />
              </div>
              <div style={{ fontWeight: 800, fontSize: 15, marginTop: 17 }}>
                {topic.name}
              </div>
              <div
                className="muted"
                style={{ fontSize: 12, marginTop: 4, flex: 1 }}
              >
                {topic.description || "No description yet."}
              </div>
              <div className="eyebrow" style={{ marginTop: 14 }}>
                {topic._count.concepts} concepts
              </div>
            </SpotlightCard>
          ))}
        </div>
      ) : (
        <EmptyState
          title="Create your first topic"
          detail="Topics give your learning a structure. Start with a subject you want to understand."
          action={
            <Link href="/topics/new" className="btn btn-primary">
              Create topic
            </Link>
          }
        />
      )}
    </div>
  );
}
