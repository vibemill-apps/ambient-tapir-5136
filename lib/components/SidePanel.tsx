'use client';

import React from 'react';
import { RegionData, ExerciseData, exerciseDetails, getColorForScore } from '@/lib/data';
import { cn, formatDelta } from '@/lib/utils';

interface SidePanelProps {
  region: RegionData | null;
}

export default function SidePanel({ region }: SidePanelProps) {
  if (!region) {
    return (
      <div className="h-full flex items-center justify-center p-6">
        <p className="text-gray-500 text-center text-sm">
          Tap a body region to see form details and exercise breakdown
        </p>
      </div>
    );
  }

  const details = exerciseDetails[region.id] || [];
  const trendIcon = region.trend === 'up' ? '▲' : region.trend === 'down' ? '▼' : '―';
  const trendColor = region.trend === 'up' ? 'text-green-400' : region.trend === 'down' ? 'text-red-400' : 'text-yellow-400';

  return (
    <div className="h-full overflow-y-auto p-4 space-y-5">
      {/* Region header */}
      <div className="border-b border-gray-700 pb-3">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <span
            className="inline-block w-4 h-4 rounded-full"
            style={{ backgroundColor: region.color }}
          />
          {region.name}
        </h2>
        <span className={cn('text-sm', trendColor)}>
          {trendIcon} {formatDelta(region.weeklyChange)} this week
        </span>
      </div>

      {/* Key stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-gray-800 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-white">{region.totalReps}</div>
          <div className="text-xs text-gray-400">Total Reps</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-white">{region.totalSets}</div>
          <div className="text-xs text-gray-400">Sets</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-3 text-center">
          <div
            className="text-2xl font-bold"
            style={{ color: getColorForScore(region.formQualityScore) }}
          >
            {region.formQualityScore}%
          </div>
          <div className="text-xs text-gray-400">Form Score</div>
        </div>
      </div>

      {/* Common issue */}
      <div className="bg-gray-800 rounded-lg p-3">
        <p className="text-xs text-gray-400 mb-1">Most Common Issue</p>
        <p className="text-sm text-yellow-300">{region.commonIssue}</p>
      </div>

      {/* Exercise breakdown */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-2">Exercise Breakdown</h3>
        <div className="space-y-2">
          {details.map((ex, idx) => (
            <div
              key={idx}
              className="bg-gray-800 rounded-lg p-3 flex justify-between items-center"
            >
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{ex.exercise}</p>
                <p className="text-xs text-gray-400">{ex.issue}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {ex.reps} reps / {ex.sets} sets
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-10 rounded-full"
                  style={{ backgroundColor: getColorForScore(ex.score) }}
                />
                <span
                  className="text-sm font-bold"
                  style={{ color: getColorForScore(ex.score) }}
                >
                  {ex.score}%
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Mini trend chart (abstract sparkline using divs) */}
      <div>
        <h3 className="text-sm font-semibold text-gray-300 mb-2">Form Quality Trend (last 5 days)</h3>
        <div className="flex items-end gap-1 h-16">
          {[65, 70, 68, 75, region.formQualityScore].map((val, i) => (
            <div
              key={i}
              className="flex-1 rounded-t transition-all"
              style={{
                height: `${val}%`,
                backgroundColor: getColorForScore(val),
                opacity: 0.8,
              }}
            />
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}
