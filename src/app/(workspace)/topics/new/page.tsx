import Link from "next/link";
import { TopicEditor } from "@/components/topic-editor";

export default function NewTopicPage() { return <div style={{ maxWidth: 660, margin: "0 auto" }}><Link href="/topics" className="muted" style={{ fontSize: 12 }}>← Back to topics</Link><div className="eyebrow" style={{ marginTop: 26 }}>LEARNING WORKSPACE</div><h1 style={{ fontSize: 28, margin: "8px 0 7px" }}>Create a topic</h1><p className="muted" style={{ fontSize: 13, margin: "0 0 20px" }}>Set up a place to collect related concepts and notes.</p><TopicEditor/></div>; }
