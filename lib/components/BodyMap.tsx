'use client';

import React from 'react';
import { RegionData, getColorForScore } from '@/lib/data';

interface BodyMapProps {
  regions: RegionData[];
  selectedRegion: string | null;
  onSelectRegion: (id: string) => void;
}

export default function BodyMap({ regions, selectedRegion, onSelectRegion }: BodyMapProps) {
  const mapWidth = 400;
  const mapHeight = 600;

  return (
    <svg
      viewBox={`0 0 ${mapWidth} ${mapHeight}`}
      className="w-full h-auto max-h-full"
      style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.15))' }}
    >
      {/* Head */}
      <ellipse
        cx={200}
        cy={60}
        rx={55}
        ry={45}
        fill="#6b7280"
        stroke={selectedRegion === 'head' ? '#fff' : '#374151'}
        strokeWidth={selectedRegion === 'head' ? 3 : 1.5}
        className="cursor-pointer transition-all duration-200 hover:opacity-80"
        onClick={() => onSelectRegion('head')}
      />

      {/* Neck */}
      <rect
        x={180}
        y={100}
        width={40}
        height={25}
        rx={5}
        fill="#6b7280"
        stroke={selectedRegion === 'neck' ? '#fff' : '#374151'}
        strokeWidth={selectedRegion === 'neck' ? 3 : 1.5}
        className="cursor-pointer transition-all duration-200 hover:opacity-80"
        onClick={() => onSelectRegion('neck')}
      />

      {/* Shoulders - trapezius / deltoid area */}
      <ellipse
        cx={200}
        cy={150}
        rx={90}
        ry={30}
        fill={getColorForScore(regions.find(r => r.id === 'shoulders')?.formQualityScore ?? 70)}
        fillOpacity={0.8}
        stroke={selectedRegion === 'shoulders' ? '#fff' : '#374151'}
        strokeWidth={selectedRegion === 'shoulders' ? 3 : 1.5}
        className="cursor-pointer transition-all duration-200 hover:opacity-80"
        onClick={() => onSelectRegion('shoulders')}
      />

      {/* Chest - pecs */}
      <ellipse
        cx={200}
        cy={210}
        rx={70}
        ry={50}
        fill={getColorForScore(regions.find(r => r.id === 'chest')?.formQualityScore ?? 70)}
        fillOpacity={0.8}
        stroke={selectedRegion === 'chest' ? '#fff' : '#374151'}
        strokeWidth={selectedRegion === 'chest' ? 3 : 1.5}
        className="cursor-pointer transition-all duration-200 hover:opacity-80"
        onClick={() => onSelectRegion('chest')}
      />

      {/* Arms - left */}
      <g className="cursor-pointer transition-all duration-200 hover:opacity-80" onClick={() => onSelectRegion('arms')}>
        <rect
          x={90}
          y={160}
          width={35}
          height={120}
          rx={10}
          fill={getColorForScore(regions.find(r => r.id === 'arms')?.formQualityScore ?? 70)}
          fillOpacity={0.8}
          stroke={selectedRegion === 'arms' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'arms' ? 3 : 1.5}
        />
        {/* Forearm */}
        <rect
          x={95}
          y={280}
          width={25}
          height={80}
          rx={8}
          fill={getColorForScore(regions.find(r => r.id === 'arms')?.formQualityScore ?? 70)}
          fillOpacity={0.6}
          stroke={selectedRegion === 'arms' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'arms' ? 3 : 1}
        />
      </g>

      {/* Arms - right */}
      <g className="cursor-pointer transition-all duration-200 hover:opacity-80" onClick={() => onSelectRegion('arms')}>
        <rect
          x={275}
          y={160}
          width={35}
          height={120}
          rx={10}
          fill={getColorForScore(regions.find(r => r.id === 'arms')?.formQualityScore ?? 70)}
          fillOpacity={0.8}
          stroke={selectedRegion === 'arms' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'arms' ? 3 : 1.5}
        />
        {/* Forearm */}
        <rect
          x={280}
          y={280}
          width={25}
          height={80}
          rx={8}
          fill={getColorForScore(regions.find(r => r.id === 'arms')?.formQualityScore ?? 70)}
          fillOpacity={0.6}
          stroke={selectedRegion === 'arms' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'arms' ? 3 : 1}
        />
      </g>

      {/* Core / Abs */}
      <rect
        x={160}
        y={240}
        width={80}
        height={100}
        rx={10}
        fill={getColorForScore(regions.find(r => r.id === 'core')?.formQualityScore ?? 70)}
        fillOpacity={0.8}
        stroke={selectedRegion === 'core' ? '#fff' : '#374151'}
        strokeWidth={selectedRegion === 'core' ? 3 : 1.5}
        className="cursor-pointer transition-all duration-200 hover:opacity-80"
        onClick={() => onSelectRegion('core')}
      />

      {/* Back - trapezius / lats */}
      <ellipse
        cx={200}
        cy={180}
        rx={75}
        ry={60}
        fill={getColorForScore(regions.find(r => r.id === 'back')?.formQualityScore ?? 70)}
        fillOpacity={0.8}
        stroke={selectedRegion === 'back' ? '#fff' : '#374151'}
        strokeWidth={selectedRegion === 'back' ? 3 : 1.5}
        className="cursor-pointer transition-all duration-200 hover:opacity-80"
        onClick={() => onSelectRegion('back')}
      />

      {/* Legs - left */}
      <g className="cursor-pointer transition-all duration-200 hover:opacity-80" onClick={() => onSelectRegion('legs')}>
        <rect
          x={160}
          y={350}
          width={45}
          height={150}
          rx={10}
          fill={getColorForScore(regions.find(r => r.id === 'legs')?.formQualityScore ?? 70)}
          fillOpacity={0.8}
          stroke={selectedRegion === 'legs' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'legs' ? 3 : 1.5}
        />
        {/* Calf */}
        <rect
          x={165}
          y={500}
          width={35}
          height={80}
          rx={8}
          fill={getColorForScore(regions.find(r => r.id === 'legs')?.formQualityScore ?? 70)}
          fillOpacity={0.6}
          stroke={selectedRegion === 'legs' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'legs' ? 3 : 1}
        />
      </g>

      {/* Legs - right */}
      <g className="cursor-pointer transition-all duration-200 hover:opacity-80" onClick={() => onSelectRegion('legs')}>
        <rect
          x={205}
          y={350}
          width={45}
          height={150}
          rx={10}
          fill={getColorForScore(regions.find(r => r.id === 'legs')?.formQualityScore ?? 70)}
          fillOpacity={0.8}
          stroke={selectedRegion === 'legs' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'legs' ? 3 : 1.5}
        />
        {/* Calf */}
        <rect
          x={210}
          y={500}
          width={35}
          height={80}
          rx={8}
          fill={getColorForScore(regions.find(r => r.id === 'legs')?.formQualityScore ?? 70)}
          fillOpacity={0.6}
          stroke={selectedRegion === 'legs' ? '#fff' : '#374151'}
          strokeWidth={selectedRegion === 'legs' ? 3 : 1}
        />
      </g>

      {/* Feet */}
      <ellipse cx={185} cy={590} rx={30} ry={10} fill="#6b7280" className="cursor-default" />
      <ellipse cx={225} cy={590} rx={30} ry={10} fill="#6b7280" className="cursor-default" />
    </svg>
  );
}
