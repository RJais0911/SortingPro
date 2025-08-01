import React, { useState, useCallback } from 'react';
import ArrayConfiguration from './components/ArrayConfiguration';
import SortingVisualizer from './components/SortingVisualizer';
import { generateRandomArray } from './utils/arrayUtils';

const SORTING_ALGORITHMS = [
  { name: 'Bubble Sort', key: 'bubble' },
  { name: 'Selection Sort', key: 'selection' },
  { name: 'Insertion Sort', key: 'insertion' },
  { name: 'Merge Sort', key: 'merge' },
  { name: 'Quick Sort', key: 'quick' },
  { name: 'Heap Sort', key: 'heap' }
];

function App() {
  const [array, setArray] = useState<number[]>([5, 2, 8, 1, 9, 4, 7]);
  const [arraySize, setArraySize] = useState<number>(7);
  const [speed, setSpeed] = useState<number>(50);

  const handleArraySizeChange = useCallback((size: number) => {
    setArraySize(size);
    setArray(generateRandomArray(size));
  }, []);

  const handleRandomizeArray = useCallback(() => {
    setArray(generateRandomArray(arraySize));
  }, [arraySize]);

  const handleManualArrayInput = useCallback((newArray: number[]) => {
    setArray(newArray);
    setArraySize(newArray.length);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-800 mb-4">
            Sorting Algorithm Visualizer
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Interactive visualization of popular sorting algorithms. Adjust array size, 
            input custom values, and watch algorithms sort in real-time.
          </p>
        </div>

        {/* Array Configuration */}
        <ArrayConfiguration
          array={array}
          arraySize={arraySize}
          speed={speed}
          onArraySizeChange={handleArraySizeChange}
          onRandomizeArray={handleRandomizeArray}
          onManualArrayInput={handleManualArrayInput}
          onSpeedChange={setSpeed}
        />

        {/* Sorting Visualizers Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mt-12">
          {SORTING_ALGORITHMS.map((algorithm) => (
            <SortingVisualizer
              key={algorithm.key}
              algorithm={algorithm}
              array={[...array]}
              speed={speed}
            />
          ))}
        </div>

        {/* Footer */}
      {/* Navigation Bar */}
      <nav className="mt-16 bg-white border-t border-slate-200 shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-6 mb-4 md:mb-0">
              <div className="text-slate-800 font-semibold text-lg">
                Sorting Algorithm Visualizer
              </div>
              <div className="hidden md:flex items-center space-x-4 text-sm text-slate-600">
                <span className="bg-slate-100 px-3 py-1 rounded-full">React</span>
                <span className="bg-slate-100 px-3 py-1 rounded-full">TypeScript</span>
                <span className="bg-slate-100 px-3 py-1 rounded-full">Tailwind CSS</span>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-slate-600 text-sm">
                Built by <span className="font-semibold text-slate-800">Ruchi Jaiswal</span>
              </div>
              <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">RJ</span>
              </div>
            </div>
          </div>
        </div>
      </nav>
      </div>
    </div>
  );
}

export default App;