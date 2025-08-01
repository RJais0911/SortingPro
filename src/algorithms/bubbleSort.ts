import { SortingStep } from '../types/sorting';

export function bubbleSort(array: number[]): SortingStep[] {
  const steps: SortingStep[] = [];
  const arr = [...array];
  const n = arr.length;
  let comparisons = 0;
  let swaps = 0;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    let swapped = false;
    
    for (let j = 0; j < n - i - 1; j++) {
      comparisons++;
      
      // Show comparison
      steps.push({
        array: [...arr],
        comparing: [j, j + 1],
        sorted: [...sorted],
        comparisons,
        swaps
      });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swaps++;
        swapped = true;

        // Show swap
        steps.push({
          array: [...arr],
          swapping: [j, j + 1],
          sorted: [...sorted],
          comparisons,
          swaps
        });
      }
    }

    // Mark the last element as sorted
    sorted.push(n - i - 1);
    
    steps.push({
      array: [...arr],
      sorted: [...sorted],
      comparisons,
      swaps
    });

    if (!swapped) break;
  }

  // Mark all elements as sorted
  for (let i = 0; i < n; i++) {
    if (!sorted.includes(i)) {
      sorted.push(i);
    }
  }

  steps.push({
    array: [...arr],
    sorted: [...sorted],
    comparisons,
    swaps
  });

  return steps;
}