import { SortingStep } from '../types/sorting';

export function selectionSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;

    // Find minimum element in remaining array
    for (let j = i + 1; j < n; j++) {
      comparisons++;
      
      steps.push({
        array: [...arr],
        comparing: [minIdx, j],
        sorted: [...sorted],
        comparisons,
        swaps
      });

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }

    // Swap if needed
    if (minIdx !== i) {
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      swaps++;

      steps.push({
        array: [...arr],
        swapping: [i, minIdx],
        sorted: [...sorted],
        comparisons,
        swaps
      });
    }

    // Mark element as sorted
    sorted.push(i);
    steps.push({
      array: [...arr],
      sorted: [...sorted],
      comparisons,
      swaps
    });
  }

  // Mark last element as sorted
  sorted.push(n - 1);
  steps.push({
    array: [...arr],
    sorted: [...sorted],
    comparisons,
    swaps
  });

  return steps;
}