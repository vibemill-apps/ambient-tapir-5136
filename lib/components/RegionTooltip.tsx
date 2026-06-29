'use client';

import React from 'react';

interface RegionTooltipProps {
  x: number;
  y: number;
  name: string;
  visible: boolean;
}

export default function RegionTooltip({ x, y, name, visible }: RegionTooltipProps) {
  if (!visible) return null;

  return (
    <div
      className="absolute pointer-events-none bg-gray-900 bg-opacity-90 text-white text-xs rounded px-2 py-1 border border-gray-600 shadow-lg z-10"
      style={{
        left: x,
        top: y - 30,
        transform: 'translateX(-50%)',
        whiteSpace: 'nowrap',
      }}
    >
      {name}
    </div>
  );
}
