import Link from "next/link";
import { redirect } from "next/navigation";
import { ConceptEditor } from "@/components/concept-editor";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";

export default async function NewConceptPage({ searchParams }: { searchParams: Promise<{ topicId?: string }> }) {
  const user = await requireUser();
  const { topicId } = await searchParams;
  const topics = await prisma.topic.findMany({ where: { userId: user.id }, select: { id: true, name: true }, orderBy: { name: "asc" } });
  const ownedTopics: { id: string; name: string }[] = topics;
  if (!ownedTopics.length) redirect("/topics/new");
  const selected = topicId && ownedTopics.some((topic) => topic.id === topicId) ? topicId : ownedTopics[0].id;
  return <div style={{ maxWidth: 800, margin: "0 auto" }}><Link href={`/topics/${selected}`} className="muted" style={{ fontSize: 12 }}>← Back to topic</Link><div className="eyebrow" style={{ marginTop: 25 }}>CONCEPT EDITOR</div><h1 style={{ fontSize: 28, margin: "8px 0 7px" }}>New concept</h1><p className="muted" style={{ fontSize: 13, margin: "0 0 19px" }}>Capture what you understand and what you want to remember.</p><ConceptEditor topics={ownedTopics} concept={{ topicId: selected, title: "", explanation: "", notes: "", examples: [], pseudocode: "", timeComplexity: "", spaceComplexity: "", status: "not_started" }}/></div>;
}
