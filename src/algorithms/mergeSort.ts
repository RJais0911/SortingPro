import { SortingStep } from '../types/sorting';

let globalComparisons = 0;
let globalSwaps = 0;
let globalSteps: SortingStep[] = [];

export function mergeSort(array: number[]): SortingStep[] {
  globalSteps = [];
  globalComparisons = 0;
  globalSwaps = 0;
  
  const arr = [...array];
  mergeSortHelper(arr, 0, arr.length - 1);
  
  // Mark all as sorted at the end
  globalSteps.push({
    array: [...arr],
    sorted: Array.from({ length: arr.length }, (_, i) => i),
    comparisons: globalComparisons,
    swaps: globalSwaps
  });
  
  return globalSteps;
}

function mergeSortHelper(arr: number[], left: number, right: number): void {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);
  
  mergeSortHelper(arr, left, mid);
  mergeSortHelper(arr, mid + 1, right);
  merge(arr, left, mid, right);
}

function merge(arr: number[], left: number, mid: number, right: number): void {
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);
  
  let i = 0, j = 0, k = left;

  // Show the subarrays being merged
  const mergingIndices = Array.from({ length: right - left + 1 }, (_, idx) => left + idx);
  globalSteps.push({
    array: [...arr],
    merging: mergingIndices,
    comparisons: globalComparisons,
    swaps: globalSwaps
  });

  while (i < leftArr.length && j < rightArr.length) {
    globalComparisons++;
    
    globalSteps.push({
      array: [...arr],
      comparing: [k],
      merging: mergingIndices,
      comparisons: globalComparisons,
      swaps: globalSwaps
    });

    if (leftArr[i] <= rightArr[j]) {
      arr[k] = leftArr[i];
      i++;
    } else {
      arr[k] = rightArr[j];
      j++;
    }
    
    globalSwaps++;
    globalSteps.push({
      array: [...arr],
      swapping: [k],
      merging: mergingIndices,
      comparisons: globalComparisons,
      swaps: globalSwaps
    });
    
    k++;
  }

  while (i < leftArr.length) {
    arr[k] = leftArr[i];
    globalSwaps++;
    
    globalSteps.push({
      array: [...arr],
      swapping: [k],
      merging: mergingIndices,
      comparisons: globalComparisons,
      swaps: globalSwaps
    });
    
    i++;
    k++;
  }

  while (j < rightArr.length) {
    arr[k] = rightArr[j];
    globalSwaps++;
    
    globalSteps.push({
      array: [...arr],
      swapping: [k],
      merging: mergingIndices,
      comparisons: globalComparisons,
      swaps: globalSwaps
    });
    
    j++;
    k++;
  }
}