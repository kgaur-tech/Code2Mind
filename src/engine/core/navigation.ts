import type { ExecutionStep } from "@/engine/types";

export function clampStepIndex(index: number, steps: readonly ExecutionStep<unknown>[]): number {
  if (steps.length === 0) return 0;
  return Math.min(Math.max(index, 0), steps.length - 1);
}

export function getAdjacentStepIndex(currentIndex: number, direction: -1 | 1, steps: readonly ExecutionStep<unknown>[]): number {
  return clampStepIndex(currentIndex + direction, steps);
}
