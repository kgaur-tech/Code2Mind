import type { BinarySearchState, BinarySearchTrace, ExecutionStep } from "@/engine/types";

export class InvalidSearchInputError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "InvalidSearchInputError";
  }
}

export function executeBinarySearch(array: readonly number[], target: number): BinarySearchTrace {
  if (!Number.isFinite(target)) throw new InvalidSearchInputError("Target must be a finite number.");
  if (array.some((value) => !Number.isFinite(value))) throw new InvalidSearchInputError("Every array value must be a finite number.");
  if (array.some((value, index) => index > 0 && value < array[index - 1])) {
    throw new InvalidSearchInputError("Array must be sorted in ascending order.");
  }

  const steps: ExecutionStep<BinarySearchState>[] = [];
  const addStep = (operation: string, explanation: string, state: BinarySearchState, highlights: string[] = []) => {
    steps.push({ stepNumber: steps.length, operation, explanation, state: { ...state, array: [...state.array] }, highlights });
  };
  let left = 0;
  let right = array.length - 1;
  const state: BinarySearchState = { array: [...array], left, right, mid: null, target, comparedValue: null, resultIndex: null, status: array.length ? "searching" : "not_found" };
  addStep("initialize", array.length ? `Search for ${target} in the sorted array.` : "The array is empty, so the target cannot be present.", state);

  while (left <= right) {
    const mid = left + Math.floor((right - left) / 2);
    state.left = left;
    state.right = right;
    state.mid = mid;
    state.comparedValue = array[mid];
    state.status = "searching";
    addStep("compare", `Compare the target ${target} with the middle value ${array[mid]} at index ${mid}.`, state, [String(mid)]);
    if (array[mid] === target) {
      state.resultIndex = mid;
      state.status = "found";
      addStep("found", `Target found at index ${mid}. This returns the first matching midpoint encountered; duplicates may have another match.`, state, [String(mid)]);
      return { steps, resultIndex: mid };
    }
    if (array[mid] < target) {
      left = mid + 1;
      state.left = left;
      addStep("move_left", `${array[mid]} is less than ${target}; discard the left half and move left to ${left}.`, state, [String(mid)]);
    } else {
      right = mid - 1;
      state.right = right;
      addStep("move_right", `${array[mid]} is greater than ${target}; discard the right half and move right to ${right}.`, state, [String(mid)]);
    }
  }

  state.left = left;
  state.right = right;
  state.mid = null;
  state.comparedValue = null;
  state.resultIndex = null;
  state.status = "not_found";
  addStep("not_found", `Search range is empty. ${target} is not in the array.`, state);
  return { steps, resultIndex: null };
}
