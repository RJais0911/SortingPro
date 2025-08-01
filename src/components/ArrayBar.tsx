import React from 'react';

interface ArrayBarProps {
  value: number;
  index: number;
  maxValue: number;
  isComparing: boolean;
  isSwapping: boolean;
  isSorted: boolean;
  isPivot: boolean;
  arrayLength: number;
}

export default function ArrayBar({
  value,
  index,
  maxValue,
  isComparing,
  isSwapping,
  isSorted,
  isPivot,
  arrayLength
}: ArrayBarProps) {
  const height = Math.max((value / maxValue) * 200, 8); // Minimum height of 8px
  const width = Math.max(280 / arrayLength - 4, 4); // Responsive width with minimum

  const getBarColor = () => {
    if (isPivot) return 'bg-purple-500';
    if (isSwapping) return 'bg-red-500';
    if (isComparing) return 'bg-yellow-500';
    if (isSorted) return 'bg-green-500';
    return 'bg-blue-400';
  };

  const getBorderColor = () => {
    if (isPivot) return 'border-purple-600';
    if (isSwapping) return 'border-red-600';
    if (isComparing) return 'border-yellow-600';
    if (isSorted) return 'border-green-600';
    return 'border-blue-500';
  };

  return (
    <div className="flex flex-col items-center">
      <div
        className={`${getBarColor()} ${getBorderColor()} border-2 rounded-t transition-all duration-300 ease-in-out hover:opacity-80`}
        style={{
          height: `${height}px`,
          width: `${width}px`,
          minWidth: '4px'
        }}
      />
      {arrayLength <= 20 && (
        <span className="text-xs text-slate-600 mt-1 font-medium">
          {value}
        </span>
      )}
    </div>
  );
}