"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { conceptInputSchema, entityIdSchema } from "@/lib/validation/schemas";
import type { ActionState } from "@/server/actions/topics";

function parseExamples(value: string | undefined): string[] | null {
  if (!value?.trim()) return [];
  try {
    const parsed: unknown = JSON.parse(value);
    if (
      Array.isArray(parsed) &&
      parsed.every((item) => typeof item === "string")
    )
      return parsed;
  } catch {
    return value
      .split("\n")
      .map((line) => line.trim())
      .filter(Boolean);
  }
  return null;
}

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 180);
}

export async function createConcept(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const parsed = conceptInputSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return {
      error: parsed.error.issues[0]?.message ?? "Check the concept fields.",
    };
  const examples = parseExamples(parsed.data.examples);
  if (!examples)
    return {
      error:
        "Examples must be a JSON array of strings or one example per line.",
    };
  const ownsTopic = await prisma.topic.findFirst({
    where: { id: parsed.data.topicId, userId: user.id },
    select: { id: true },
  });
  if (!ownsTopic) return { error: "Topic not found." };
  let conceptId: string;
  try {
    const slug = slugify(parsed.data.title);
    const concept = await prisma.concept.create({
      data: {
        userId: user.id,
        topicId: ownsTopic.id,
        title: parsed.data.title,
        slug,
        explanation: parsed.data.explanation || null,
        notes: parsed.data.notes || null,
        examples,
        pseudocode: parsed.data.pseudocode || null,
        timeComplexity: parsed.data.timeComplexity || null,
        spaceComplexity: parsed.data.spaceComplexity || null,
        status: parsed.data.status,
      },
    });
    conceptId = concept.id;
    revalidatePath("/dashboard");
    revalidatePath("/topics");
    revalidatePath(`/topics/${ownsTopic.id}`);
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2002")
      return {
        error: "A concept with this title already exists in that topic.",
      };
    return { error: "Could not save the concept. Please try again." };
  }
  redirect(`/concepts/${conceptId}`);
}

export async function updateConcept(
  id: string,
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  if (!entityIdSchema.safeParse(id).success)
    return { error: "Concept not found." };
  const parsed = conceptInputSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success)
    return {
      error: parsed.error.issues[0]?.message ?? "Check the concept fields.",
    };
  const examples = parseExamples(parsed.data.examples);
  if (!examples)
    return {
      error:
        "Examples must be a JSON array of strings or one example per line.",
    };
  const topic = await prisma.topic.findFirst({
    where: { id: parsed.data.topicId, userId: user.id },
    select: { id: true },
  });
  if (!topic) return { error: "Topic not found." };
  try {
    const result = await prisma.concept.updateMany({
      where: { id, userId: user.id },
      data: {
        topicId: topic.id,
        title: parsed.data.title,
        slug: slugify(parsed.data.title),
        explanation: parsed.data.explanation || null,
        notes: parsed.data.notes || null,
        examples,
        pseudocode: parsed.data.pseudocode || null,
        timeComplexity: parsed.data.timeComplexity || null,
        spaceComplexity: parsed.data.spaceComplexity || null,
        status: parsed.data.status,
      },
    });
    if (!result.count) return { error: "Concept not found." };
    revalidatePath("/dashboard");
    revalidatePath("/topics");
    revalidatePath(`/topics/${topic.id}`);
    revalidatePath(`/concepts/${id}`);
    return { success: "Concept updated." };
  } catch {
    return {
      error: "Could not update the concept. The title may already be in use.",
    };
  }
}

export async function deleteConcept(id: string): Promise<ActionState> {
  const user = await requireUser();
  if (!entityIdSchema.safeParse(id).success)
    return { error: "Concept not found." };
  try {
    const result = await prisma.concept.deleteMany({
      where: { id, userId: user.id },
    });
    if (!result.count) return { error: "Concept not found." };
    revalidatePath("/dashboard");
    revalidatePath("/topics");
    return { success: "Concept deleted." };
  } catch {
    return { error: "Could not delete the concept. Please try again." };
  }
}
