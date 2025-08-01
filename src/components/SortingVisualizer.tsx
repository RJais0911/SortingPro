import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Play, Pause, RotateCcw, SkipForward, SkipBack } from 'lucide-react';
import ArrayBar from './ArrayBar';
import { SortingStep, AlgorithmState } from '../types/sorting';
import { bubbleSort } from '../algorithms/bubbleSort';
import { selectionSort } from '../algorithms/selectionSort';
import { insertionSort } from '../algorithms/insertionSort';
import { mergeSort } from '../algorithms/mergeSort';
import { quickSort } from '../algorithms/quickSort';
import { heapSort } from '../algorithms/heapSort';

interface SortingVisualizerProps {
  algorithm: { name: string; key: string };
  array: number[];
  speed: number;
}

const algorithmMap = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort
};

export default function SortingVisualizer({ algorithm, array, speed }: SortingVisualizerProps) {
  const [currentArray, setCurrentArray] = useState<number[]>([...array]);
  const [steps, setSteps] = useState<SortingStep[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [state, setState] = useState<AlgorithmState>('idle');
  const [comparisons, setComparisons] = useState<number>(0);
  const [swaps, setSwaps] = useState<number>(0);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const maxValue = Math.max(...array);

  // Reset when array changes
  useEffect(() => {
    handleReset();
  }, [array]);

  const executeStep = useCallback((step: SortingStep) => {
    setCurrentArray([...step.array]);
    setComparisons(step.comparisons || 0);
    setSwaps(step.swaps || 0);
  }, []);

  const startSorting = useCallback(() => {
    if (steps.length === 0) {
      const algorithmFunction = algorithmMap[algorithm.key as keyof typeof algorithmMap];
      const sortingSteps = algorithmFunction([...array]);
      setSteps(sortingSteps);
      setCurrentStep(-1);
    }
    
    setState('running');
    setIsPlaying(true);
  }, [algorithm.key, array, steps.length]);

  const pauseSorting = useCallback(() => {
    setIsPlaying(false);
    setState('paused');
  }, []);

  const resumeSorting = useCallback(() => {
    setIsPlaying(true);
    setState('running');
  }, []);

  const handleReset = useCallback(() => {
    setCurrentArray([...array]);
    setSteps([]);
    setCurrentStep(-1);
    setIsPlaying(false);
    setState('idle');
    setComparisons(0);
    setSwaps(0);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [array]);

  const stepForward = useCallback(() => {
    if (currentStep < steps.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      executeStep(steps[nextStep]);
      
      if (nextStep === steps.length - 1) {
        setState('completed');
        setIsPlaying(false);
      }
    }
  }, [currentStep, steps, executeStep]);

  const stepBackward = useCallback(() => {
    if (currentStep > -1) {
      const prevStep = currentStep - 1;
      setCurrentStep(prevStep);
      
      if (prevStep === -1) {
        setCurrentArray([...array]);
        setComparisons(0);
        setSwaps(0);
      } else {
        executeStep(steps[prevStep]);
      }
    }
  }, [currentStep, steps, executeStep, array]);

  // Animation loop
  useEffect(() => {
    if (isPlaying && steps.length > 0) {
      const delay = 101 - speed; // Invert speed (higher speed = lower delay)
      
      intervalRef.current = setInterval(() => {
        setCurrentStep(prev => {
          const nextStep = prev + 1;
          
          if (nextStep >= steps.length) {
            setIsPlaying(false);
            setState('completed');
            return prev;
          }
          
          executeStep(steps[nextStep]);
          
          if (nextStep === steps.length - 1) {
            setIsPlaying(false);
            setState('completed');
          }
          
          return nextStep;
        });
      }, delay);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isPlaying, steps, speed, executeStep]);

  const getStateColor = () => {
    switch (state) {
      case 'running': return 'border-green-400 bg-green-50';
      case 'paused': return 'border-yellow-400 bg-yellow-50';
      case 'completed': return 'border-blue-400 bg-blue-50';
      default: return 'border-slate-200 bg-white';
    }
  };

  const currentStepData = currentStep >= 0 ? steps[currentStep] : null;

  return (
    <div className={`rounded-xl shadow-lg p-6 border-2 transition-all duration-300 ${getStateColor()}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-semibold text-slate-800">{algorithm.name}</h3>
        <div className="flex items-center gap-2 text-sm text-slate-600">
          <span className="bg-slate-100 px-2 py-1 rounded">
            {comparisons} comparisons
          </span>
          <span className="bg-slate-100 px-2 py-1 rounded">
            {swaps} swaps
          </span>
        </div>
      </div>

      {/* Visualization */}
      <div className="mb-6">
        <div className="flex items-end justify-center gap-1 h-64 bg-slate-50 rounded-lg p-4">
          {currentArray.map((value, index) => (
            <ArrayBar
              key={index}
              value={value}
              index={index}
              maxValue={maxValue}
              isComparing={currentStepData?.comparing?.includes(index) || false}
              isSwapping={currentStepData?.swapping?.includes(index) || false}
              isSorted={currentStepData?.sorted?.includes(index) || state === 'completed'}
              isPivot={currentStepData?.pivot === index}
              arrayLength={currentArray.length}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={state === 'idle' ? startSorting : isPlaying ? pauseSorting : resumeSorting}
          disabled={state === 'completed'}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-slate-400 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          {state === 'idle' ? 'Sort' : isPlaying ? 'Pause' : 'Resume'}
        </button>
        
        <button
          onClick={handleReset}
          className="bg-slate-600 hover:bg-slate-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
        
        <button
          onClick={stepBackward}
          disabled={currentStep <= -1 || isPlaying}
          className="bg-orange-600 hover:bg-orange-700 disabled:bg-slate-400 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          <SkipBack className="w-4 h-4" />
          Step Back
        </button>
        
        <button
          onClick={stepForward}
          disabled={currentStep >= steps.length - 1 || isPlaying || steps.length === 0}
          className="bg-purple-600 hover:bg-purple-700 disabled:bg-slate-400 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center gap-2"
        >
          <SkipForward className="w-4 h-4" />
          Step Forward
        </button>
      </div>

      {/* Progress */}
      {steps.length > 0 && (
        <div className="mt-4">
          <div className="flex justify-between text-sm text-slate-600 mb-1">
            <span>Progress</span>
            <span>{Math.max(0, currentStep + 1)} / {steps.length}</span>
          </div>
          <div className="w-full bg-slate-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all duration-200"
              style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}