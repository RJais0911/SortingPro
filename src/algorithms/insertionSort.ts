import { SortingStep } from '../types/sorting';

export function insertionSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [0]; // First element is considered sorted

  steps.push({
    array: [...arr],
    sorted: [...sorted],
    comparisons,
    swaps
  });

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    let j = i - 1;

    // Show the element being inserted
    steps.push({
      array: [...arr],
      comparing: [i],
      sorted: [...sorted],
      comparisons,
      swaps
    });

    while (j >= 0) {
      comparisons++;
      
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        sorted: [...sorted],
        comparisons,
        swaps
      });

      if (arr[j] <= key) break;

      arr[j + 1] = arr[j];
      swaps++;

      steps.push({
        array: [...arr],
        swapping: [j, j + 1],
        sorted: [...sorted],
        comparisons,
        swaps
      });

      j--;
    }

    arr[j + 1] = key;
    sorted.push(i);

    steps.push({
      array: [...arr],
      sorted: [...sorted],
      comparisons,
      swaps
    });
  }

  return steps;
}