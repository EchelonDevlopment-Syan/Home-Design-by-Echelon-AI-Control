import React from 'react';
import { RoomStats, RoomType } from '../types';

interface BlueprintViewProps {
  rooms: RoomStats[];
  width: number;
  depth: number;
}

const getColorForRoom = (type: RoomType) => {
  switch (type) {
    case RoomType.BEDROOM: return 'rgba(59, 130, 246, 0.2)'; // Blue
    case RoomType.BATHROOM: return 'rgba(34, 197, 94, 0.2)'; // Green
    case RoomType.KITCHEN: return 'rgba(234, 179, 8, 0.2)'; // Yellow/Orange
    case RoomType.LIVING: return 'rgba(249, 115, 22, 0.2)'; // Orange
    case RoomType.GARAGE: return 'rgba(107, 114, 128, 0.2)'; // Gray
    default: return 'rgba(200, 200, 200, 0.2)';
  }
};

const getBorderForRoom = (type: RoomType) => {
  switch (type) {
    case RoomType.BEDROOM: return '#1d4ed8';
    case RoomType.BATHROOM: return '#15803d';
    case RoomType.KITCHEN: return '#a16207';
    case RoomType.LIVING: return '#c2410c';
    default: return '#374151';
  }
};

export const BlueprintView: React.FC<BlueprintViewProps> = ({ rooms, width, depth }) => {
  // Simplified procedural generation of a "floorplan" layout for visual effect
  // In a real app, this would be an actual SVG path or CAD file render.
  
  // Create a grid layout simulation
  const scale = 8; // Pixels per foot approx
  const canvasWidth = width * scale;
  const canvasHeight = depth * scale;

  // Simple layout algorithm to stack rooms
  let currentX = 10;
  let currentY = 10;
  let maxHeightInRow = 0;

  const renderedRooms = rooms.map((room, index) => {
    const roomW = room.width * scale;
    const roomH = room.length * scale;

    const x = currentX;
    const y = currentY;

    // Move to next spot
    if (currentX + roomW > canvasWidth - 10) {
      currentX = 10;
      currentY += maxHeightInRow + 10;
      maxHeightInRow = 0;
    } else {
      currentX += roomW + 5; // Wall thickness
    }
    maxHeightInRow = Math.max(maxHeightInRow, roomH);

    return (
      <g key={index}>
        <rect
          x={x}
          y={y}
          width={roomW}
          height={roomH}
          fill={getColorForRoom(room.type)}
          stroke={getBorderForRoom(room.type)}
          strokeWidth="2"
        />
        <text
          x={x + roomW / 2}
          y={y + roomH / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="10"
          fontWeight="bold"
          fill="#1f2937"
          className="pointer-events-none select-none uppercase tracking-wide"
        >
          {room.type}
        </text>
        <text
          x={x + roomW / 2}
          y={y + roomH / 2 + 12}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="8"
          fill="#4b5563"
          className="pointer-events-none select-none"
        >
          {room.width}' x {room.length}'
        </text>
      </g>
    );
  });

  return (
    <div className="w-full h-full bg-blueprint-paper p-4 border-2 border-slate-300 shadow-inner relative overflow-hidden">
      {/* Grid Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" 
           style={{ backgroundImage: 'linear-gradient(#0052cc 1px, transparent 1px), linear-gradient(90deg, #0052cc 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>
      
      <svg 
        width="100%" 
        height="100%" 
        viewBox={`0 0 ${canvasWidth + 50} ${canvasHeight + 100}`}
        preserveAspectRatio="xMidYMid meet"
        className="drop-shadow-lg"
      >
        <rect x="0" y="0" width={canvasWidth + 20} height={canvasHeight + 20} fill="white" stroke="#0052cc" strokeWidth="4" />
        {renderedRooms}
        
        {/* Dimensions */}
        <line x1="0" y1={canvasHeight + 30} x2={canvasWidth + 20} y2={canvasHeight + 30} stroke="#000" strokeWidth="1" markerEnd="url(#arrow)" markerStart="url(#arrow)" />
        <text x={(canvasWidth + 20)/2} y={canvasHeight + 45} textAnchor="middle" fontSize="14">Width: {width} ft</text>

        <line x1={canvasWidth + 40} y1="0" x2={canvasWidth + 40} y2={canvasHeight + 20} stroke="#000" strokeWidth="1" />
         <text x={canvasWidth + 55} y={(canvasHeight + 20)/2} textAnchor="middle" writingMode="tb" fontSize="14">Depth: {depth} ft</text>
      </svg>
    </div>
  );
};