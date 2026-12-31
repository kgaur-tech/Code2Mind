"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth/session";
import { entityIdSchema, topicInputSchema } from "@/lib/validation/schemas";

export type ActionState = { error?: string; success?: string };

export async function createTopic(
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const parsed = topicInputSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });
  if (!parsed.success)
    return {
      error: parsed.error.issues[0]?.message ?? "Check the topic fields.",
    };
  let topicId: string;
  try {
    const topic = await prisma.topic.create({
      data: {
        userId: user.id,
        name: parsed.data.name,
        description: parsed.data.description || null,
      },
    });
    topicId = topic.id;
    revalidatePath("/dashboard");
    revalidatePath("/topics");
  } catch (error) {
    if (error instanceof Error && "code" in error && error.code === "P2002")
      return { error: "You already have a topic with that name." };
    return { error: "Could not create the topic. Please try again." };
  }
  redirect(`/topics/${topicId}`);
}

export async function updateTopic(
  id: string,
  _previous: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const user = await requireUser();
  const validId = entityIdSchema.safeParse(id);
  if (!validId.success) return { error: "Topic not found." };
  const parsed = topicInputSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });
  if (!parsed.success)
    return {
      error: parsed.error.issues[0]?.message ?? "Check the topic fields.",
    };
  try {
    const result = await prisma.topic.updateMany({
      where: { id, userId: user.id },
      data: {
        name: parsed.data.name,
        description: parsed.data.description || null,
      },
    });
    if (!result.count) return { error: "Topic not found." };
    revalidatePath("/topics");
    revalidatePath(`/topics/${id}`);
    revalidatePath("/dashboard");
    return { success: "Topic updated." };
  } catch {
    return {
      error: "Could not update the topic. The name may already be in use.",
    };
  }
}

export async function deleteTopic(id: string): Promise<ActionState> {
  const user = await requireUser();
  if (!entityIdSchema.safeParse(id).success)
    return { error: "Topic not found." };
  try {
    const result = await prisma.topic.deleteMany({
      where: { id, userId: user.id },
    });
    if (!result.count) return { error: "Topic not found." };
    revalidatePath("/topics");
    revalidatePath("/dashboard");
    return { success: "Topic deleted." };
  } catch {
    return { error: "Could not delete the topic. Please try again." };
  }
}
