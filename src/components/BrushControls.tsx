'use client';

import React from 'react';
import { BrushSettings } from '@/types/drawing';

interface BrushControlsProps {
  brushSettings: BrushSettings;
  onBrushSettingsChange: (settings: BrushSettings) => void;
}

const PRESET_COLORS = [
  '#000000', // Black
  '#FF0000', // Red
  '#00FF00', // Green
  '#0000FF', // Blue
  '#FFFF00', // Yellow
  '#FF00FF', // Magenta
  '#00FFFF', // Cyan
  '#FFA500', // Orange
  '#800080', // Purple
  '#008000', // Dark Green
  '#FFC0CB', // Pink
  '#A52A2A', // Brown
];

const PRESET_SIZES = [1, 2, 3, 5, 8, 12, 16, 20, 24, 32];

export const BrushControls: React.FC<BrushControlsProps> = ({
  brushSettings,
  onBrushSettingsChange,
}) => {
  const handleColorChange = (color: string) => {
    console.log('Brush color changed to:', color);
    onBrushSettingsChange({
      ...brushSettings,
      color,
    });
  };

  const handleSizeChange = (size: number) => {
    console.log('Brush size changed to:', size);
    onBrushSettingsChange({
      ...brushSettings,
      size,
    });
  };

  const handleCustomColorChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const color = event.target.value;
    handleColorChange(color);
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Brush Settings</h3>
      
      {/* Color Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Color
        </label>
        
        {/* Preset Colors */}
        <div className="grid grid-cols-6 gap-2 mb-3">
          {PRESET_COLORS.map((color) => (
            <button
              key={color}
              onClick={() => handleColorChange(color)}
              className={`w-8 h-8 rounded-full border-2 transition-all ${
                brushSettings.color === color
                  ? 'border-gray-800 scale-110'
                  : 'border-gray-300 hover:border-gray-500'
              }`}
              style={{ backgroundColor: color }}
              title={color}
            />
          ))}
        </div>
        
        {/* Custom Color Picker */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600">Custom:</label>
          <input
            type="color"
            value={brushSettings.color}
            onChange={handleCustomColorChange}
            className="w-10 h-10 rounded border border-gray-300 cursor-pointer"
          />
          <span className="text-sm text-gray-500 font-mono">
            {brushSettings.color}
          </span>
        </div>
      </div>
      
      {/* Size Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Size: {brushSettings.size}px
        </label>
        
        {/* Size Slider */}
        <input
          type="range"
          min="1"
          max="50"
          value={brushSettings.size}
          onChange={(e) => handleSizeChange(parseInt(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
        />
        
        {/* Preset Sizes */}
        <div className="flex flex-wrap gap-2 mt-2">
          {PRESET_SIZES.map((size) => (
            <button
              key={size}
              onClick={() => handleSizeChange(size)}
              className={`px-3 py-1 text-xs rounded border transition-all ${
                brushSettings.size === size
                  ? 'bg-blue-500 text-white border-blue-500'
                  : 'bg-gray-100 text-gray-700 border-gray-300 hover:bg-gray-200'
              }`}
            >
              {size}px
            </button>
          ))}
        </div>
      </div>
      
      {/* Brush Preview */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preview
        </label>
        <div className="flex items-center justify-center h-12 bg-white border border-gray-200 rounded">
          <div
            className="rounded-full"
            style={{
              backgroundColor: brushSettings.color,
              width: `${brushSettings.size}px`,
              height: `${brushSettings.size}px`,
            }}
          />
        </div>
      </div>
    </div>
  );
}; 