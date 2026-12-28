import Link from "next/link";
import { notFound } from "next/navigation";
import { ConceptEditor } from "@/components/concept-editor";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { entityIdSchema } from "@/lib/validation/schemas";

export default async function EditConceptPage({ params }: { params: Promise<{ conceptId: string }> }) {
  const { conceptId } = await params;
  if (!entityIdSchema.safeParse(conceptId).success) notFound();
  const user = await requireUser();
  const [concept, topics] = await Promise.all([
    prisma.concept.findFirst({ where: { id: conceptId, userId: user.id } }),
    prisma.topic.findMany({ where: { userId: user.id }, select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);
  if (!concept) notFound();
  return <div style={{ maxWidth: 800, margin: "0 auto" }}><Link href={`/concepts/${concept.id}`} className="muted" style={{ fontSize: 12 }}>← Back to concept</Link><div className="eyebrow" style={{ marginTop: 25 }}>CONCEPT EDITOR</div><h1 style={{ fontSize: 28, margin: "8px 0 7px" }}>Edit concept</h1><div style={{ marginTop: 20 }}><ConceptEditor topics={topics} concept={concept}/></div></div>;
}
