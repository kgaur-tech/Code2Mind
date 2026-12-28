import { describe, expect, it } from "vitest";
import { executeBinarySearch, InvalidSearchInputError } from "@/engine/algorithms/binary-search";
import { clampStepIndex, getAdjacentStepIndex } from "@/engine/core/navigation";

describe("executeBinarySearch", () => {
  it("finds a target and returns the matching index", () => {
    const result = executeBinarySearch([2, 5, 8, 12, 17, 23], 12);
    expect(result.resultIndex).toBe(3);
    expect(result.steps.at(-1)?.operation).toBe("found");
  });
  it("reports a missing target", () => {
    const result = executeBinarySearch([1, 4, 7, 10], 6);
    expect(result.resultIndex).toBeNull();
    expect(result.steps.at(-1)?.state.status).toBe("not_found");
  });
  it("handles an empty array", () => {
    const result = executeBinarySearch([], 4);
    expect(result.resultIndex).toBeNull();
    expect(result.steps).toHaveLength(2);
    expect(result.steps[0].state.status).toBe("not_found");
  });
  it("handles a single matching element", () => {
    const result = executeBinarySearch([9], 9);
    expect(result.resultIndex).toBe(0);
  });
  it("handles a single nonmatching element", () => {
    const result = executeBinarySearch([9], 2);
    expect(result.resultIndex).toBeNull();
    expect(result.steps.at(-1)?.state.left).toBe(0);
    expect(result.steps.at(-1)?.state.right).toBe(-1);
  });
  it("returns the first matching midpoint encountered for duplicates", () => {
    const result = executeBinarySearch([2, 2, 2, 2, 2], 2);
    expect(result.resultIndex).toBe(2);
  });
  it("rejects unsorted input without sorting it", () => {
    expect(() => executeBinarySearch([1, 5, 3], 3)).toThrow(InvalidSearchInputError);
    expect(() => executeBinarySearch([1, 5, 3], 3)).toThrow("sorted in ascending order");
  });
  it("rejects non-finite values", () => {
    expect(() => executeBinarySearch([1, Number.NaN], 1)).toThrow(InvalidSearchInputError);
  });
  it("records pointer movement in ordered immutable snapshots", () => {
    const trace = executeBinarySearch([1, 2, 3, 4, 5, 6, 7], 7);
    const move = trace.steps.find((step) => step.operation === "move_left");
    expect(move?.state.left).toBe(4);
    expect(move?.state.right).toBe(6);
    expect(trace.steps.map((step) => step.stepNumber)).toEqual(trace.steps.map((_, index) => index));
    expect(trace.steps[0].state.left).toBe(0);
  });
  it("supports previous and next trace navigation by index", () => {
    const trace = executeBinarySearch([1, 2, 3], 2);
    expect(clampStepIndex(1, trace.steps)).toBe(1);
    expect(clampStepIndex(0, trace.steps)).toBe(0);
    expect(clampStepIndex(-1, trace.steps)).toBe(0);
    expect(clampStepIndex(100, trace.steps)).toBe(trace.steps.length - 1);
    expect(getAdjacentStepIndex(1, -1, trace.steps)).toBe(0);
    expect(getAdjacentStepIndex(1, 1, trace.steps)).toBe(2);
    expect(getAdjacentStepIndex(0, -1, trace.steps)).toBe(0);
    expect(getAdjacentStepIndex(trace.steps.length - 1, 1, trace.steps)).toBe(trace.steps.length - 1);
    expect(clampStepIndex(2, [])).toBe(0);
  });
});
