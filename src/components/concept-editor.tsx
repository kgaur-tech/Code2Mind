"use client";

import { useActionState } from "react";
import { createConcept, updateConcept } from "@/server/actions/concepts";
import { Notice } from "@/components/feedback";

export interface ConceptFormData {
  id?: string;
  topicId: string;
  title: string;
  explanation: string | null;
  notes: string | null;
  examples: unknown;
  pseudocode: string | null;
  timeComplexity: string | null;
  spaceComplexity: string | null;
  status: string;
}

export function ConceptEditor({
  topics,
  concept,
}: {
  topics: { id: string; name: string }[];
  concept?: ConceptFormData;
}) {
  const action = concept?.id
    ? updateConcept.bind(null, concept.id)
    : createConcept;
  const [state, formAction, pending] = useActionState(action, {});
  const examples = Array.isArray(concept?.examples)
    ? concept.examples
        .filter((item): item is string => typeof item === "string")
        .join("\n")
    : "";
  return (
    <form
      action={formAction}
      className="panel"
      style={{ padding: 23, display: "grid", gap: 16 }}
    >
      <div
        className="concept-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15 }}
      >
        <div>
          <label className="label" htmlFor="title">
            Concept title
          </label>
          <input
            className="field"
            id="title"
            name="title"
            required
            maxLength={160}
            defaultValue={concept?.title}
            placeholder="e.g. Binary Search"
          />
        </div>
        <div>
          <label className="label" htmlFor="topicId">
            Topic
          </label>
          <select
            className="field"
            id="topicId"
            name="topicId"
            required
            defaultValue={concept?.topicId ?? topics[0]?.id}
          >
            {topics.map((topic) => (
              <option key={topic.id} value={topic.id}>
                {topic.name}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label className="label" htmlFor="explanation">
          Explanation
        </label>
        <textarea
          className="field"
          id="explanation"
          name="explanation"
          rows={5}
          maxLength={20000}
          defaultValue={concept?.explanation ?? ""}
          placeholder="Explain the idea in your own words…"
        />
      </div>
      <div>
        <label className="label" htmlFor="notes">
          Personal notes
        </label>
        <textarea
          className="field"
          id="notes"
          name="notes"
          rows={3}
          maxLength={20000}
          defaultValue={concept?.notes ?? ""}
          placeholder="Questions, reminders, or useful observations…"
        />
      </div>
      <div>
        <label className="label" htmlFor="examples">
          Examples <span className="muted">(one per line)</span>
        </label>
        <textarea
          className="field mono"
          id="examples"
          name="examples"
          rows={3}
          maxLength={10000}
          defaultValue={examples}
          placeholder={"[2, 5, 8, 12], target = 8"}
          style={{ fontSize: 12 }}
        />
      </div>
      <div>
        <label className="label" htmlFor="pseudocode">
          Pseudocode
        </label>
        <textarea
          className="field mono"
          id="pseudocode"
          name="pseudocode"
          rows={5}
          maxLength={10000}
          defaultValue={concept?.pseudocode ?? ""}
          placeholder="while left <= right…"
          style={{ fontSize: 12 }}
        />
      </div>
      <div
        className="concept-meta-grid"
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 15 }}
      >
        <div>
          <label className="label" htmlFor="timeComplexity">
            Time complexity
          </label>
          <input
            className="field mono"
            id="timeComplexity"
            name="timeComplexity"
            maxLength={80}
            defaultValue={concept?.timeComplexity ?? ""}
            placeholder="O(log n)"
          />
        </div>
        <div>
          <label className="label" htmlFor="spaceComplexity">
            Space complexity
          </label>
          <input
            className="field mono"
            id="spaceComplexity"
            name="spaceComplexity"
            maxLength={80}
            defaultValue={concept?.spaceComplexity ?? ""}
            placeholder="O(1)"
          />
        </div>
        <div>
          <label className="label" htmlFor="status">
            Learning status
          </label>
          <select
            className="field"
            id="status"
            name="status"
            defaultValue={concept?.status ?? "not_started"}
          >
            <option value="not_started">Not started</option>
            <option value="learning">Learning</option>
            <option value="understood">Understood</option>
            <option value="needs_review">Needs review</option>
          </select>
        </div>
      </div>
      <Notice error={state.error} success={state.success} />
      <div style={{ display: "flex", justifyContent: "end" }}>
        <button
          className="btn btn-primary"
          disabled={pending || !topics.length}
        >
          {pending ? "Saving…" : concept ? "Save changes" : "Save concept"}
        </button>
      </div>
    </form>
  );
}
