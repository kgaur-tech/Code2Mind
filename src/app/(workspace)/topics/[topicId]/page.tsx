import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Pencil, Plus } from "lucide-react";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { DeleteButton } from "@/components/delete-button";
import { EmptyState } from "@/components/feedback";
import { entityIdSchema } from "@/lib/validation/schemas";

export default async function TopicDetailPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params;
  if (!entityIdSchema.safeParse(topicId).success) notFound();
  const user = await requireUser();
  const topic = await prisma.topic.findFirst({ where: { id: topicId, userId: user.id }, include: { concepts: { where: { userId: user.id }, orderBy: { updatedAt: "desc" } } } });
  if (!topic) notFound();
  const concepts: { id: string; title: string; status: string; updatedAt: Date }[] = topic.concepts;
  return <><Link href="/topics" className="muted" style={{ fontSize: 12 }}>← All topics</Link><div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", margin: "21px 0 24px" }}><div><div className="eyebrow">TOPIC</div><h1 style={{ fontSize: 31, margin: "7px 0" }}>{topic.name}</h1><p className="muted" style={{ margin: 0, fontSize: 13 }}>{topic.description || "A space for your learning notes and concepts."}</p></div><div style={{ display: "flex", gap: 8 }}><Link className="btn" href={`/topics/${topic.id}/edit`}><Pencil size={14}/> Edit</Link><Link className="btn btn-primary" href={`/concepts/new?topicId=${topic.id}`}><Plus size={14}/> Add concept</Link></div></div>
    {concepts.length ? <div style={{ display: "grid", gap: 10 }}>{concepts.map((concept) => <div className="panel" key={concept.id} style={{ padding: "17px 19px", display: "flex", alignItems: "center", gap: 13 }}><Link href={`/concepts/${concept.id}`} className="focus-ring" style={{ flex: 1 }}><div style={{ fontWeight: 800, fontSize: 14 }}>{concept.title}</div><div className="muted" style={{ fontSize: 11, marginTop: 5 }}>{concept.status.replaceAll("_", " ")} · updated {concept.updatedAt.toLocaleDateString()}</div></Link><Link aria-label={`Open ${concept.title}`} href={`/concepts/${concept.id}`} style={{ color: "var(--muted)" }}><ArrowRight size={16}/></Link></div>)}</div> : <EmptyState title="No concepts in this topic yet" detail="Add a concept to capture an explanation, examples, pseudocode, and complexity notes." action={<Link href={`/concepts/new?topicId=${topic.id}`} className="btn btn-primary">Add a concept</Link>}/>}<div style={{ marginTop: 28, borderTop: "1px solid var(--border)", paddingTop: 18 }}><DeleteButton kind="topic" id={topic.id} label={topic.name}/></div>
  </>;
}
