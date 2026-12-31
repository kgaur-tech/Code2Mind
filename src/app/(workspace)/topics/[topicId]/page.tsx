import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Pencil, Plus } from "lucide-react";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { DeleteButton } from "@/components/delete-button";
import { EmptyState } from "@/components/feedback";
import { entityIdSchema } from "@/lib/validation/schemas";
import { SpotlightCard } from "@/components/spotlight-card";

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ topicId: string }>;
}) {
  const { topicId } = await params;
  if (!entityIdSchema.safeParse(topicId).success) notFound();
  const user = await requireUser();
  const topic = await prisma.topic.findFirst({
    where: { id: topicId, userId: user.id },
    include: {
      concepts: { where: { userId: user.id }, orderBy: { updatedAt: "desc" } },
    },
  });
  if (!topic) notFound();
  const concepts: {
    id: string;
    title: string;
    status: string;
    updatedAt: Date;
  }[] = topic.concepts;
  return (
    <div className="content-reveal">
      <Link href="/topics" className="muted" style={{ fontSize: 12 }}>
        ← All topics
      </Link>
      <div
        className="page-heading"
        style={{ alignItems: "flex-start", margin: "21px 0 24px" }}
      >
        <div>
          <div className="eyebrow">TOPIC</div>
          <h1 style={{ fontSize: 31, margin: "7px 0" }}>{topic.name}</h1>
          <p className="muted" style={{ margin: 0, fontSize: 13 }}>
            {topic.description ||
              "A space for your learning notes and concepts."}
          </p>
        </div>
        <div className="page-actions">
          <Link className="btn" href={`/topics/${topic.id}/edit`}>
            <Pencil size={14} /> Edit
          </Link>
          <Link
            className="btn btn-primary"
            href={`/concepts/new?topicId=${topic.id}`}
          >
            <Plus size={14} /> Add concept
          </Link>
        </div>
      </div>
      {concepts.length ? (
        <div style={{ display: "grid", gap: 10 }}>
          {concepts.map((concept) => (
            <SpotlightCard
              className="panel focus-ring"
              key={concept.id}
              href={`/concepts/${concept.id}`}
              style={{
                padding: "17px 19px",
                display: "flex",
                alignItems: "center",
                gap: 13,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 800, fontSize: 14 }}>
                  {concept.title}
                </div>
                <div className="muted" style={{ fontSize: 11, marginTop: 5 }}>
                  {concept.status.replaceAll("_", " ")} · updated{" "}
                  {concept.updatedAt.toLocaleDateString()}
                </div>
              </div>
              <ArrowRight size={16} color="var(--muted)" />
            </SpotlightCard>
          ))}
        </div>
      ) : (
        <EmptyState
          title="No concepts in this topic yet"
          detail="Add a concept to capture an explanation, examples, pseudocode, and complexity notes."
          action={
            <Link
              href={`/concepts/new?topicId=${topic.id}`}
              className="btn btn-primary"
            >
              Add a concept
            </Link>
          }
        />
      )}
      <div
        style={{
          marginTop: 28,
          borderTop: "1px solid var(--border)",
          paddingTop: 18,
        }}
      >
        <DeleteButton kind="topic" id={topic.id} label={topic.name} />
      </div>
    </div>
  );
}
