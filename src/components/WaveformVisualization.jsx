import React from 'react';

export function WaveformVisualization({ waveformData, isPlaying, duration }) {
  // Generate mock waveform data if not provided
  const data = waveformData || Array.from({ length: 50 }, () => Math.random() * 100);
  
  return (
    <div className="relative h-16 bg-surfaceGlass rounded-lg p-2 overflow-hidden">
      <div className="flex items-end justify-center h-full space-x-1">
        {data.map((height, index) => (
          <div
            key={index}
            className={`waveform-bar ${isPlaying && index < data.length * 0.3 ? 'active' : ''}`}
            style={{
              height: `${Math.max(height, 10)}%`,
              width: '2px',
              minHeight: '4px'
            }}
          />
        ))}
      </div>
      
      {/* Progress indicator */}
      {isPlaying && (
        <div 
          className="absolute top-0 left-0 h-full bg-primary bg-opacity-20 transition-all duration-1000"
          style={{ width: '30%' }}
        />
      )}
    </div>
  );
}