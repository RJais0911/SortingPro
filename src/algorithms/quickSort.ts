import { SortingStep } from '../types/sorting';

let globalComparisons = 0;
let globalSwaps = 0;
let globalSteps: SortingStep[] = [];
let globalSorted: number[] = [];

export function quickSort(array: number[]): SortingStep[] {
  globalSteps = [];
  globalComparisons = 0;
  globalSwaps = 0;
  globalSorted = [];
  
  const arr = [...array];
  quickSortHelper(arr, 0, arr.length - 1);
  
  // Mark all as sorted at the end
  globalSorted = Array.from({ length: arr.length }, (_, i) => i);
  globalSteps.push({
    array: [...arr],
    sorted: [...globalSorted],
    comparisons: globalComparisons,
    swaps: globalSwaps
  });
  
  return globalSteps;
}

function quickSortHelper(arr: number[], low: number, high: number): void {
  if (low < high) {
    const pivotIndex = partition(arr, low, high);
    
    // Mark pivot as sorted
    if (!globalSorted.includes(pivotIndex)) {
      globalSorted.push(pivotIndex);
    }
    
    quickSortHelper(arr, low, pivotIndex - 1);
    quickSortHelper(arr, pivotIndex + 1, high);
  } else if (low === high) {
    // Single element is sorted
    if (!globalSorted.includes(low)) {
      globalSorted.push(low);
      globalSteps.push({
        array: [...arr],
        sorted: [...globalSorted],
        comparisons: globalComparisons,
        swaps: globalSwaps
      });
    }
  }
}

function partition(arr: number[], low: number, high: number): number {
  const pivot = arr[high];
  let i = low - 1;

  // Show pivot selection
  globalSteps.push({
    array: [...arr],
    pivot: high,
    sorted: [...globalSorted],
    comparisons: globalComparisons,
    swaps: globalSwaps
  });

  for (let j = low; j < high; j++) {
    globalComparisons++;
    
    // Show comparison with pivot
    globalSteps.push({
      array: [...arr],
      comparing: [j, high],
      pivot: high,
      sorted: [...globalSorted],
      comparisons: globalComparisons,
      swaps: globalSwaps
    });

    if (arr[j] <= pivot) {
      i++;
      if (i !== j) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
        globalSwaps++;
        
        // Show swap
        globalSteps.push({
          array: [...arr],
          swapping: [i, j],
          pivot: high,
          sorted: [...globalSorted],
          comparisons: globalComparisons,
          swaps: globalSwaps
        });
      }
    }
  }

  // Place pivot in correct position
  if (i + 1 !== high) {
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    globalSwaps++;
    
    globalSteps.push({
      array: [...arr],
      swapping: [i + 1, high],
      sorted: [...globalSorted],
      comparisons: globalComparisons,
      swaps: globalSwaps
    });
  }

  return i + 1;
}