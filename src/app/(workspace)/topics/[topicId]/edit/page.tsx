import Link from "next/link";
import { notFound } from "next/navigation";
import { TopicEditor } from "@/components/topic-editor";
import { requireUser } from "@/lib/auth/session";
import { prisma } from "@/lib/db";
import { entityIdSchema } from "@/lib/validation/schemas";

export default async function EditTopicPage({ params }: { params: Promise<{ topicId: string }> }) {
  const { topicId } = await params;
  if (!entityIdSchema.safeParse(topicId).success) notFound();
  const user = await requireUser();
  const topic = await prisma.topic.findFirst({ where: { id: topicId, userId: user.id }, select: { id: true, name: true, description: true } });
  if (!topic) notFound();
  return <div style={{ maxWidth: 660, margin: "0 auto" }}><Link href={`/topics/${topic.id}`} className="muted" style={{ fontSize: 12 }}>← Back to topic</Link><div className="eyebrow" style={{ marginTop: 26 }}>LEARNING WORKSPACE</div><h1 style={{ fontSize: 28, margin: "8px 0 7px" }}>Edit topic</h1><div style={{ marginTop: 20 }}><TopicEditor topic={topic}/></div></div>;
}
