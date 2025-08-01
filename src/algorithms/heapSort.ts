import { SortingStep } from '../types/sorting';

let globalComparisons = 0;
let globalSwaps = 0;
let globalSteps: SortingStep[] = [];

export function heapSort(array: number[]): SortingStep[] {
  globalSteps = [];
  globalComparisons = 0;
  globalSwaps = 0;
  
  const arr = [...array];
  const n = arr.length;
  const sorted: number[] = [];

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    heapify(arr, n, i, sorted);
  }

  globalSteps.push({
    array: [...arr],
    sorted: [...sorted],
    comparisons: globalComparisons,
    swaps: globalSwaps
  });

  // Extract elements from heap one by one
  for (let i = n - 1; i > 0; i--) {
    // Move current root to end
    [arr[0], arr[i]] = [arr[i], arr[0]];
    globalSwaps++;
    
    sorted.push(i);
    
    globalSteps.push({
      array: [...arr],
      swapping: [0, i],
      sorted: [...sorted],
      comparisons: globalComparisons,
      swaps: globalSwaps
    });

    // Call heapify on the reduced heap
    heapify(arr, i, 0, sorted);
  }

  // Mark first element as sorted
  sorted.push(0);
  globalSteps.push({
    array: [...arr],
    sorted: [...sorted],
    comparisons: globalComparisons,
    swaps: globalSwaps
  });

  return globalSteps;
}

function heapify(arr: number[], n: number, i: number, sorted: number[]): void {
  let largest = i;
  const left = 2 * i + 1;
  const right = 2 * i + 2;

  // Show current node being heapified
  globalSteps.push({
    array: [...arr],
    comparing: [i],
    sorted: [...sorted],
    comparisons: globalComparisons,
    swaps: globalSwaps
  });

  if (left < n) {
    globalComparisons++;
    globalSteps.push({
      array: [...arr],
      comparing: [largest, left],
      sorted: [...sorted],
      comparisons: globalComparisons,
      swaps: globalSwaps
    });
    
    if (arr[left] > arr[largest]) {
      largest = left;
    }
  }

  if (right < n) {
    globalComparisons++;
    globalSteps.push({
      array: [...arr],
      comparing: [largest, right],
      sorted: [...sorted],
      comparisons: globalComparisons,
      swaps: globalSwaps
    });
    
    if (arr[right] > arr[largest]) {
      largest = right;
    }
  }

  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    globalSwaps++;
    
    globalSteps.push({
      array: [...arr],
      swapping: [i, largest],
      sorted: [...sorted],
      comparisons: globalComparisons,
      swaps: globalSwaps
    });

    heapify(arr, n, largest, sorted);
  }
}