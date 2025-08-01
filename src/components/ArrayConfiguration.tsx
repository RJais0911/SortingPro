import React, { useState, useRef } from 'react';
import { Shuffle, Settings, Play } from 'lucide-react';

interface ArrayConfigurationProps {
  array: number[];
  arraySize: number;
  speed: number;
  onArraySizeChange: (size: number) => void;
  onRandomizeArray: () => void;
  onManualArrayInput: (array: number[]) => void;
  onSpeedChange: (speed: number) => void;
}

export default function ArrayConfiguration({
  array,
  arraySize,
  speed,
  onArraySizeChange,
  onRandomizeArray,
  onManualArrayInput,
  onSpeedChange
}: ArrayConfigurationProps) {
  const [manualInput, setManualInput] = useState<string>('');
  const [inputError, setInputError] = useState<string>('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleArraySizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const size = parseInt(e.target.value);
    onArraySizeChange(size);
  };

  const handleManualInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setManualInput(e.target.value);
    setInputError('');
  };

  const handleManualInputSubmit = () => {
    try {
      const values = manualInput
        .split(',')
        .map(val => {
          const num = parseInt(val.trim());
          if (isNaN(num)) throw new Error('Invalid number');
          return num;
        })
        .filter(num => num >= 1 && num <= 100);

      if (values.length === 0) {
        setInputError('Please enter valid numbers (1-100)');
        return;
      }

      if (values.length > 50) {
        setInputError('Maximum 50 elements allowed');
        return;
      }

      onManualArrayInput(values);
      setInputError('');
      setManualInput('');
    } catch (error) {
      setInputError('Please enter comma-separated numbers (e.g., 5,2,8,1,9)');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleManualInputSubmit();
    }
  };

  const getSpeedLabel = (speed: number) => {
    if (speed <= 30) return 'Slow';
    if (speed <= 70) return 'Medium';
    return 'Fast';
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-slate-200">
      <div className="flex items-center gap-3 mb-6">
        <Settings className="w-6 h-6 text-blue-600" />
        <h2 className="text-2xl font-semibold text-slate-800">Array Configuration</h2>
      </div>

      {/* Current Array Display */}
      <div className="mb-8">
        <label className="block text-sm font-medium text-slate-700 mb-3">
          Current Array ({array.length} elements)
        </label>
        <div className="bg-slate-50 rounded-lg p-4 border-2 border-dashed border-slate-200">
          <div className="flex flex-wrap gap-2">
            {array.map((value, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Array Size Control */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            Array Size: {arraySize}
          </label>
          <input
            type="range"
            min="5"
            max="50"
            value={arraySize}
            onChange={handleArraySizeChange}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>5</span>
            <span>50</span>
          </div>
        </div>

        {/* Speed Control */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            Speed: {getSpeedLabel(speed)}
          </label>
          <input
            type="range"
            min="10"
            max="100"
            value={speed}
            onChange={(e) => onSpeedChange(parseInt(e.target.value))}
            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer slider"
          />
          <div className="flex justify-between text-xs text-slate-500">
            <span>Slow</span>
            <span>Fast</span>
          </div>
        </div>

        {/* Randomize Button */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            Generate New Array
          </label>
          <button
            onClick={onRandomizeArray}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          >
            <Shuffle className="w-4 h-4" />
            Randomize
          </button>
        </div>

        {/* Manual Input */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">
            Manual Input
          </label>
          <div className="flex gap-2">
            <input
              ref={inputRef}
              type="text"
              value={manualInput}
              onChange={handleManualInputChange}
              onKeyPress={handleKeyPress}
              placeholder="5,2,8,1,9"
              className="flex-1 px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
            />
            <button
              onClick={handleManualInputSubmit}
              className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-lg transition-colors duration-200"
            >
              <Play className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Error Message */}
      {inputError && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-700 text-sm">{inputError}</p>
        </div>
      )}
    </div>
  );
}