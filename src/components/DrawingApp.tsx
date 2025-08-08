'use client';

import React, { useRef, useState, useCallback } from 'react';
import { DrawingCanvas } from './DrawingCanvas';
import { BrushControls } from './BrushControls';
import { ActionButtons } from './ActionButtons';
import { 
  BrushSettings, 
  DrawingData, 
  DrawingState, 
  Stroke 
} from '@/types/drawing';
import { 
  getDefaultBrushSettings, 
  saveDrawing, 
  loadDrawing, 
  clearSavedDrawing,
  countTotalPointsRecursively // Add this import
} from '@/utils/drawingUtils';

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 450;

export const DrawingApp: React.FC = () => {
  const canvasRef = useRef<any>(null);
  const [brushSettings, setBrushSettings] = useState<BrushSettings>(getDefaultBrushSettings());
  const [strokes, setStrokes] = useState<Stroke[]>([]); // Add strokes state
  const [drawingState, setDrawingState] = useState<DrawingState>({
    isDrawing: false,
    currentStroke: null,
    mode: 'freehand',
    brushSettings: getDefaultBrushSettings(),
  });

  // Handle brush settings change
  const handleBrushSettingsChange = useCallback((newSettings: BrushSettings) => {
    setBrushSettings(newSettings);
    setDrawingState(prev => ({
      ...prev,
      brushSettings: newSettings,
    }));
  }, []);

  // Handle drawing state change
  const handleDrawingStateChange = useCallback((newState: DrawingState) => {
    setDrawingState(newState);
  }, []);

  // Handle stroke completion
  const handleStrokeComplete = useCallback((stroke: Stroke) => {
    console.log('Stroke completed in main app:', stroke);
    
    // Add stroke to state
    setStrokes(prev => [...prev, stroke]);
    
    // Demonstrate recursion by counting total points
    const allStrokes = [...strokes, stroke];
    if (allStrokes.length > 0) {
      console.log('=== RECURSION DEMONSTRATION ===');
      const totalPoints = countTotalPointsRecursively(allStrokes);
      console.log(`Total points in drawing: ${totalPoints}`);
      console.log('=== END RECURSION DEMONSTRATION ===');
    }
  }, [strokes]);

  // Clear canvas
  const handleClear = useCallback(() => {
    if (canvasRef.current) {
      canvasRef.current.clearStrokes();
    }
  }, []);

  // Save drawing
  const handleSave = useCallback(async (drawingData: DrawingData): Promise<boolean> => {
    return await saveDrawing(drawingData);
  }, []);

  // Load drawing
  const handleLoad = useCallback(async (): Promise<DrawingData | null> => {
    const drawingData = await loadDrawing();
    if (drawingData && canvasRef.current) {
      canvasRef.current.loadStrokes(drawingData.strokes);
      return drawingData;
    }
    return null;
  }, []);

  // Get current drawing data
  const getCurrentDrawingData = useCallback((): DrawingData => {
    if (canvasRef.current) {
      return canvasRef.current.getDrawingData();
    }
    return {
      strokes: [],
      canvasWidth: CANVAS_WIDTH,
      canvasHeight: CANVAS_HEIGHT,
      timestamp: Date.now(),
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            TypeScript Drawing App
          </h1>
          <p className="text-gray-600">
            A powerful drawing application built with TypeScript, Next.js, and HTML5 Canvas
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Left Sidebar - Brush Controls */}
          <div className="xl:col-span-3 lg:col-span-4">
            <BrushControls
              brushSettings={brushSettings}
              onBrushSettingsChange={handleBrushSettingsChange}
            />
          </div>

          {/* Center - Canvas */}
          <div className="xl:col-span-6 lg:col-span-8">
            <div className="bg-white p-6 rounded-lg shadow-md border border-gray-200">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Canvas</h2>
              <div className="flex justify-center overflow-hidden">
                <div className="max-w-full">
                  <DrawingCanvas
                    ref={canvasRef}
                    width={CANVAS_WIDTH}
                    height={CANVAS_HEIGHT}
                    brushSettings={brushSettings}
                    onStrokeComplete={handleStrokeComplete}
                    onDrawingStateChange={handleDrawingStateChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Sidebar - Action Buttons */}
          <div className="xl:col-span-3 lg:col-span-4">
            <ActionButtons
              onClear={handleClear}
              onSave={handleSave}
              onLoad={handleLoad}
              getDrawingData={getCurrentDrawingData}
              isDrawing={drawingState.isDrawing}
            />
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-500 text-sm">
          <p>
            Built with TypeScript, Next.js, and HTML5 Canvas | 
            Features: Freehand drawing, brush customization, save/load, export
          </p>
        </div>
      </div>
    </div>
  );
}; 