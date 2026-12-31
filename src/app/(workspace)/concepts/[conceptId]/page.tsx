import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil } from "lucide-react";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { DeleteButton } from "@/components/delete-button";
import { entityIdSchema } from "@/lib/validation/schemas";

export default async function ConceptDetailPage({
  params,
}: {
  params: Promise<{ conceptId: string }>;
}) {
  const { conceptId } = await params;
  if (!entityIdSchema.safeParse(conceptId).success) notFound();
  const user = await requireUser();
  const concept = await prisma.concept.findFirst({
    where: { id: conceptId, userId: user.id },
    include: { topic: { select: { id: true, name: true } } },
  });
  if (!concept) notFound();
  const rawExamples: unknown = concept.examples;
  const examples: string[] = Array.isArray(rawExamples)
    ? rawExamples.filter(
        (item: unknown): item is string => typeof item === "string",
      )
    : [];
  return (
    <div className="content-reveal" style={{ maxWidth: 860, margin: "0 auto" }}>
      <Link
        href={`/topics/${concept.topic.id}`}
        className="muted"
        style={{ fontSize: 12 }}
      >
        ← {concept.topic.name}
      </Link>
      <div
        className="page-heading"
        style={{ alignItems: "flex-start", margin: "22px 0 25px" }}
      >
        <div>
          <div className="eyebrow">
            CONCEPT · {concept.status.replaceAll("_", " ").toUpperCase()}
          </div>
          <h1 style={{ fontSize: 32, margin: "7px 0" }}>{concept.title}</h1>
          <div className="muted" style={{ fontSize: 12 }}>
            Updated {concept.updatedAt.toLocaleDateString()}
          </div>
        </div>
        <div className="page-actions concept-header-actions">
          <Link className="btn" href={`/concepts/${concept.id}/edit`}>
            <Pencil size={14} /> Edit
          </Link>
          <DeleteButton kind="concept" id={concept.id} label={concept.title} />
        </div>
      </div>
      {concept.explanation && (
        <section className="panel" style={{ padding: 21, marginBottom: 14 }}>
          <h2 style={{ fontSize: 14, margin: "0 0 12px" }}>Explanation</h2>
          <p
            style={{
              whiteSpace: "pre-wrap",
              color: "#c6cbd5",
              fontSize: 13,
              lineHeight: 1.8,
              margin: 0,
            }}
          >
            {concept.explanation}
          </p>
        </section>
      )}
      {concept.notes && (
        <section className="panel" style={{ padding: 21, marginBottom: 14 }}>
          <h2 style={{ fontSize: 14, margin: "0 0 12px" }}>Notes</h2>
          <p
            style={{
              whiteSpace: "pre-wrap",
              color: "#c6cbd5",
              fontSize: 13,
              lineHeight: 1.8,
              margin: 0,
            }}
          >
            {concept.notes}
          </p>
        </section>
      )}
      {examples.length > 0 && (
        <section className="panel" style={{ padding: 21, marginBottom: 14 }}>
          <h2 style={{ fontSize: 14, margin: "0 0 12px" }}>Examples</h2>
          <ul
            style={{
              color: "#c6cbd5",
              fontSize: 13,
              lineHeight: 1.8,
              paddingLeft: 20,
            }}
          >
            {examples.map((example, index) => (
              <li key={`${index}-${example}`}>{example}</li>
            ))}
          </ul>
        </section>
      )}
      {concept.pseudocode && (
        <section className="panel" style={{ padding: 21, marginBottom: 14 }}>
          <h2 style={{ fontSize: 14, margin: "0 0 12px" }}>Pseudocode</h2>
          <pre
            className="mono"
            style={{
              whiteSpace: "pre-wrap",
              color: "#b9b0ff",
              fontSize: 12,
              lineHeight: 1.75,
              margin: 0,
            }}
          >
            {concept.pseudocode}
          </pre>
        </section>
      )}
      {(concept.timeComplexity || concept.spaceComplexity) && (
        <div
          className="concept-complexity"
          style={{ display: "flex", gap: 10 }}
        >
          {concept.timeComplexity && (
            <div
              className="panel mono"
              style={{ padding: "11px 15px", fontSize: 12 }}
            >
              TIME{" "}
              <span style={{ color: "var(--cyan)" }}>
                {concept.timeComplexity}
              </span>
            </div>
          )}
          {concept.spaceComplexity && (
            <div
              className="panel mono"
              style={{ padding: "11px 15px", fontSize: 12 }}
            >
              SPACE{" "}
              <span style={{ color: "var(--cyan)" }}>
                {concept.spaceComplexity}
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
