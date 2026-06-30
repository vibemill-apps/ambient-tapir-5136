'use client';

import React, { useState } from 'react';
import { regions, RegionData, getColorForScore } from '@/lib/data';
import BodyMap from '@/lib/components/BodyMap';
import SidePanel from '@/lib/components/SidePanel';

export default function HomePage() {
  const [selectedRegionId, setSelectedRegionId] = useState<string | null>(null);
  const [hoveredRegionId, setHoveredRegionId] = useState<string | null>(null);

  const selectedRegion: RegionData | null =
    regions.find((r) => r.id === selectedRegionId) ?? null;

  return (
    <div className="flex flex-col h-screen bg-gray-1000 text-gray-100">
      {/* Minimal header */}
      <header className="flex items-center justify-between px-4 py-2 border-b border-gray-700 bg-gray-800">
        <h1 className="text-lg font-bold tracking-tight">
          BodyCheck <span className="text-blue-400">Tracker</span>
        </h1>
        <div className="flex items-center gap-4 text-xs">
          <div className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded" style={{ backgroundColor: '#22c55e' }} />
            <span>Good</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded" style={{ backgroundColor: '#eab308' }} />
            <span>Fair</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded" style={{ backgroundColor: '#f97316' }} />
            <span>Needs Work</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="inline-block w-3 h-3 rounded" style={{ backgroundColor: '#ef4444' }} />
            <span>Poor</span>
          </div>
        </div>
      </header>

      {/* Main content: map + panel */}
      <main className="flex flex-1 overflow-hidden">
        {/* Map area */}
        <div className="flex-1 flex items-center justify-center p-4 relative">
          <BodyMap
            regions={regions}
            selectedRegion={selectedRegionId}
            onSelectRegion={(id) => setSelectedRegionId(id)}
          />
          {/* Hover overlay (simple region name tooltip) */}
          {hoveredRegionId && (
            <div className="absolute top-4 left-4 bg-gray-800 bg-opacity-90 px-3 py-1 rounded text-sm text-white border border-gray-600">
              {regions.find((r) => r.id === hoveredRegionId)?.name ?? ''}
            </div>
          )}
        </div>

        {/* Side panel */}
        <aside className="w-80 lg:w-96 bg-gray-800 border-l border-gray-700 overflow-y-auto">
          <SidePanel region={selectedRegion} />
        </aside>
      </main>

      {/* Attribution */}
      <div className="text-xs text-center text-gray-600 py-1 border-t border-gray-700 bg-gray-800">
        Data sourced from{' '}
        <a
          href="https://vibemill.dev/synthetic/ar_vr_spatial/c6dabbaa"
          target="_blank"
          rel="noopener noreferrer"
          className="underline hover:text-gray-400"
        >
          vibemill.dev
        </a>
        {' '}— BodyCheck AR workout form checker by a spokesperson
      </div>
    </div>
  );
}
// idk
