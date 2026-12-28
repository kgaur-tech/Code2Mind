"use client";

import { useActionState } from "react";
import { createTopic, updateTopic } from "@/server/actions/topics";
import { Notice } from "@/components/feedback";

export function TopicEditor({ topic }: { topic?: { id: string; name: string; description: string | null } }) {
  const action = topic ? updateTopic.bind(null, topic.id) : createTopic;
  const [state, formAction, pending] = useActionState(action, {});
  return <form action={formAction} className="panel" style={{ padding: 23, display: "grid", gap: 17 }}><div><label className="label" htmlFor="name">Topic name</label><input className="field" id="name" name="name" required maxLength={120} defaultValue={topic?.name} placeholder="e.g. Arrays"/></div><div><label className="label" htmlFor="description">Description <span className="muted">(optional)</span></label><textarea className="field" id="description" name="description" rows={4} maxLength={2000} defaultValue={topic?.description ?? ""} placeholder="What are you learning in this topic?"/></div><Notice error={state.error} success={state.success}/><div style={{ display: "flex", justifyContent: "end" }}><button className="btn btn-primary" disabled={pending}>{pending ? "Saving…" : topic ? "Save changes" : "Create topic"}</button></div></form>;
}
