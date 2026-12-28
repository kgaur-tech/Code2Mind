import { z } from "zod";

export const entityIdSchema = z.string().uuid();

export const topicInputSchema = z.object({
  name: z.string().trim().min(1, "Topic name is required.").max(120),
  description: z.string().trim().max(2000).optional().or(z.literal("")),
});

export const conceptInputSchema = z.object({
  topicId: z.string().uuid(),
  title: z.string().trim().min(1, "Concept title is required.").max(160),
  explanation: z.string().max(20000).optional().or(z.literal("")),
  notes: z.string().max(20000).optional().or(z.literal("")),
  examples: z.string().max(10000).optional().or(z.literal("")),
  pseudocode: z.string().max(10000).optional().or(z.literal("")),
  timeComplexity: z.string().max(80).optional().or(z.literal("")),
  spaceComplexity: z.string().max(80).optional().or(z.literal("")),
  status: z.enum(["not_started", "learning", "understood", "needs_review"]),
});

export const authInputSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(128),
  name: z.string().trim().min(1).max(80).optional(),
});
