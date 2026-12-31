import Link from "next/link";
import { ArrowRight, BookOpen, Code2, Plus, Waypoints } from "lucide-react";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { EmptyState } from "@/components/feedback";
import { SpotlightCard } from "@/components/spotlight-card";

export default async function DashboardPage() {
  const user = await requireUser();
  const [topics, concepts] = await Promise.all([
    prisma.topic.findMany({
      where: { userId: user.id },
      orderBy: [{ displayOrder: "asc" }, { createdAt: "desc" }],
      include: { _count: { select: { concepts: true } } },
    }),
    prisma.concept.findMany({
      where: { userId: user.id },
      orderBy: { updatedAt: "desc" },
      take: 4,
      include: { topic: { select: { name: true } } },
    }),
  ]);
  type TopicSummary = {
    id: string;
    name: string;
    _count: { concepts: number };
  };
  type ConceptSummary = {
    id: string;
    title: string;
    status: string;
    topic: { name: string };
  };
  const topicSummaries: TopicSummary[] = topics;
  const conceptSummaries: ConceptSummary[] = concepts;
  return (
    <div className="content-reveal">
      <div className="page-heading" style={{ marginBottom: 28 }}>
        <div>
          <div className="eyebrow">PERSONAL LEARNING SPACE</div>
          <h1
            style={{
              fontSize: "clamp(27px,3vw,37px)",
              letterSpacing: "-.04em",
              margin: "9px 0 7px",
            }}
          >
            Welcome back{user.name ? `, ${user.name.split(" ")[0]}` : ""}.
          </h1>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            Build understanding one concept at a time.
          </p>
        </div>
        <div className="page-actions">
          <Link href="/topics/new" className="btn btn-primary focus-ring">
            <Plus size={16} /> New topic
          </Link>
        </div>
      </div>
      <SpotlightCard
        href="/visualization/binary-search"
        className="panel dashboard-promo"
        style={{
          padding: "22px 25px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 20,
          marginBottom: 23,
          background: "linear-gradient(110deg,#19172b,#151c28 65%,#132328)",
        }}
      >
        <div style={{ display: "flex", gap: 15, alignItems: "center" }}>
          <div
            style={{
              width: 43,
              height: 43,
              display: "grid",
              placeItems: "center",
              borderRadius: 12,
              background: "#8b7cff22",
              color: "#afa5ff",
            }}
          >
            <Waypoints size={22} />
          </div>
          <div>
            <div className="eyebrow">VISUALIZATION STUDIO</div>
            <div style={{ fontWeight: 800, marginTop: 4 }}>
              See Binary Search unfold, one decision at a time.
            </div>
            <div className="muted" style={{ fontSize: 12, marginTop: 3 }}>
              Choose your own sorted array and trace every pointer.
            </div>
          </div>
        </div>
        <span className="btn focus-ring">
          Open visualizer <ArrowRight size={14} />
        </span>
      </SpotlightCard>
      <div
        className="dashboard-columns"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,1.15fr) minmax(280px,.85fr)",
          gap: 20,
        }}
      >
        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              margin: "2px 1px 12px",
            }}
          >
            <h2 style={{ fontSize: 15, margin: 0 }}>My topics</h2>
            <Link href="/topics" className="muted" style={{ fontSize: 11 }}>
              View all →
            </Link>
          </div>
          {topicSummaries.length ? (
            <div style={{ display: "grid", gap: 9 }}>
              {topicSummaries.slice(0, 5).map((topic, index) => (
                <SpotlightCard
                  key={topic.id}
                  href={`/topics/${topic.id}`}
                  className="panel focus-ring"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 13,
                    padding: "15px 17px",
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      display: "grid",
                      placeItems: "center",
                      background: index % 2 ? "#45c6d81a" : "#8b7cff1a",
                      color: index % 2 ? "var(--cyan)" : "#afa5ff",
                    }}
                  >
                    <BookOpen size={17} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 750, fontSize: 13 }}>
                      {topic.name}
                    </div>
                    <div
                      className="muted"
                      style={{ fontSize: 11, marginTop: 3 }}
                    >
                      {topic._count.concepts} concepts
                    </div>
                  </div>
                  <ArrowRight size={15} color="var(--muted)" />
                </SpotlightCard>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Your learning map starts here"
              detail="Create a topic such as Arrays to organize the concepts you are learning."
              action={
                <Link href="/topics/new" className="btn btn-primary">
                  Create a topic
                </Link>
              }
            />
          )}
        </section>
        <section>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              margin: "2px 1px 12px",
            }}
          >
            <h2 style={{ fontSize: 15, margin: 0 }}>Recently updated</h2>
          </div>
          {conceptSummaries.length ? (
            <div className="panel" style={{ padding: "7px 17px" }}>
              {conceptSummaries.map((concept) => (
                <Link
                  key={concept.id}
                  href={`/concepts/${concept.id}`}
                  className="focus-ring"
                  style={{
                    display: "flex",
                    gap: 12,
                    padding: "14px 0",
                    borderBottom: "1px solid var(--border)",
                  }}
                >
                  <Code2
                    size={16}
                    color="var(--cyan)"
                    style={{ marginTop: 2 }}
                  />
                  <div>
                    <div style={{ fontWeight: 750, fontSize: 12 }}>
                      {concept.title}
                    </div>
                    <div
                      className="muted"
                      style={{ fontSize: 10, marginTop: 4 }}
                    >
                      {concept.topic.name} ·{" "}
                      {concept.status.replaceAll("_", " ")}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No concepts yet"
              detail="Add a concept inside a topic and keep your explanations and examples together."
              action={
                topicSummaries.length ? (
                  <Link
                    href={`/topics/${topicSummaries[0].id}`}
                    className="btn"
                  >
                    Open {topicSummaries[0].name}
                  </Link>
                ) : undefined
              }
            />
          )}
        </section>
      </div>
    </div>
  );
}
