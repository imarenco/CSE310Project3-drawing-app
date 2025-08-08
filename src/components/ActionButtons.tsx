'use client';

import React, { useState } from 'react';
import { DrawingData } from '@/types/drawing';

interface ActionButtonsProps {
  onClear: () => void;
  onSave: (data: DrawingData) => Promise<boolean>;
  onLoad: () => Promise<DrawingData | null>;
  getDrawingData: () => DrawingData;
  isDrawing: boolean;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({
  onClear,
  onSave,
  onLoad,
  getDrawingData,
  isDrawing,
}) => {
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleClear = () => {
    if (window.confirm('Are you sure you want to clear the canvas? This action cannot be undone.')) {
      console.log('Clearing canvas...');
      onClear();
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const drawingData = getDrawingData();
      const success = await onSave(drawingData);
      
      if (success) {
        alert('Drawing saved successfully!');
      } else {
        alert('Failed to save drawing. Please try again.');
      }
    } catch (error) {
      console.error('Error saving drawing:', error);
      alert('An error occurred while saving the drawing.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLoad = async () => {
    setIsLoading(true);
    try {
      const drawingData = await onLoad();
      
      if (drawingData) {
        console.log('Drawing loaded successfully');
        // The parent component will handle loading the data
      } else {
        alert('No saved drawing found.');
      }
    } catch (error) {
      console.error('Error loading drawing:', error);
      alert('An error occurred while loading the drawing.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    try {
      const canvas = document.querySelector('canvas') as HTMLCanvasElement;
      if (!canvas) {
        alert('Canvas not found');
        return;
      }

      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `drawing-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.png`;
      link.href = dataUrl;
      link.click();
      
      console.log('Drawing exported successfully');
    } catch (error) {
      console.error('Error exporting drawing:', error);
      alert('An error occurred while exporting the drawing.');
    }
  };

  return (
    <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">Actions</h3>
      
      <div className="space-y-3">
        {/* Clear Button */}
        <button
          onClick={handleClear}
          disabled={isDrawing}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            isDrawing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-red-500 text-white hover:bg-red-600 active:bg-red-700'
          }`}
        >
          Clear Canvas
        </button>

        {/* Save Button */}
        <button
          onClick={handleSave}
          disabled={isSaving || isDrawing}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            isSaving || isDrawing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600 active:bg-blue-700'
          }`}
        >
          {isSaving ? 'Saving...' : 'Save Drawing'}
        </button>

        {/* Load Button */}
        <button
          onClick={handleLoad}
          disabled={isLoading || isDrawing}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            isLoading || isDrawing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-green-500 text-white hover:bg-green-600 active:bg-green-700'
          }`}
        >
          {isLoading ? 'Loading...' : 'Load Drawing'}
        </button>

        {/* Export Button */}
        <button
          onClick={handleExport}
          disabled={isDrawing}
          className={`w-full py-2 px-4 rounded-lg font-medium transition-colors ${
            isDrawing
              ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
              : 'bg-purple-500 text-white hover:bg-purple-600 active:bg-purple-700'
          }`}
        >
          Export as PNG
        </button>
      </div>

      {/* Status Info */}
      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
        <p className="text-sm text-gray-600">
          {isDrawing ? 'Drawing in progress...' : 'Ready to draw'}
        </p>
        <p className="text-xs text-gray-500 mt-1">
          Click and drag to draw on the canvas
        </p>
      </div>
    </div>
  );
}; 