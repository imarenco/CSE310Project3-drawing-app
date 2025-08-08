'use client';

import React, { useRef, useEffect, useState, useCallback } from 'react';
import { 
  Point, 
  Stroke, 
  DrawingData, 
  BrushSettings, 
  DrawingState,
  CanvasDimensions 
} from '@/types/drawing';
import { 
  getCanvasCoordinates, 
  createStroke, 
  validateStroke,
  isValidPoint,
  getDefaultBrushSettings
} from '@/utils/drawingUtils';

interface DrawingCanvasProps {
  width: number;
  height: number;
  brushSettings: BrushSettings;
  onStrokeComplete?: (stroke: Stroke) => void;
  onDrawingStateChange?: (state: DrawingState) => void;
}

interface DrawingCanvasRef {
  clearStrokes: () => void;
  loadStrokes: (strokes: Stroke[]) => void;
  getDrawingData: () => DrawingData;
  redrawStrokes: () => void;
}

export const DrawingCanvas = React.forwardRef<DrawingCanvasRef, DrawingCanvasProps>(({
  width,
  height,
  brushSettings,
  onStrokeComplete,
  onDrawingStateChange,
}, ref) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [currentStroke, setCurrentStroke] = useState<Stroke | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>([]);

  // Initialize canvas context
  const getCanvasContext = useCallback((): CanvasRenderingContext2D | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;
    
    const context = canvas.getContext('2d');
    if (!context) return null;
    
    return context;
  }, []);

  // Clear the canvas
  const clearCanvas = useCallback(() => {
    const context = getCanvasContext();
    if (!context) return;
    
    context.clearRect(0, 0, width, height);
    console.log('Canvas cleared');
  }, [getCanvasContext, width, height]);

  // Redraw all strokes
  const redrawStrokes = useCallback(() => {
    const context = getCanvasContext();
    if (!context) return;
    
    clearCanvas();
    
    strokes.forEach(stroke => {
      if (stroke.points.length < 2) return;
      
      context.strokeStyle = stroke.color;
      context.lineWidth = stroke.size;
      context.lineCap = 'round';
      context.lineJoin = 'round';
      
      context.beginPath();
      context.moveTo(stroke.points[0].x, stroke.points[0].y);
      
      for (let i = 1; i < stroke.points.length; i++) {
        context.lineTo(stroke.points[i].x, stroke.points[i].y);
      }
      
      context.stroke();
    });
  }, [strokes, getCanvasContext, clearCanvas]);

  // Draw current stroke
  const drawCurrentStroke = useCallback(() => {
    if (!currentStroke || currentStroke.points.length < 2) return;
    
    const context = getCanvasContext();
    if (!context) return;
    
    context.strokeStyle = currentStroke.color;
    context.lineWidth = currentStroke.size;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    
    context.beginPath();
    context.moveTo(currentStroke.points[0].x, currentStroke.points[0].y);
    
    for (let i = 1; i < currentStroke.points.length; i++) {
      context.lineTo(currentStroke.points[i].x, currentStroke.points[i].y);
    }
    
    context.stroke();
  }, [currentStroke, getCanvasContext]);

  // Handle mouse down
  const handleMouseDown = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const point = getCanvasCoordinates(event, canvas);
    
    if (!isValidPoint(point, width, height)) return;
    
    setIsDrawing(true);
    console.log('Drawing started at:', point);
    
    const newStroke = createStroke([point], brushSettings);
    setCurrentStroke(newStroke);
    
    // Notify parent component
    onDrawingStateChange?.({
      isDrawing: true,
      currentStroke: newStroke,
      mode: 'freehand',
      brushSettings,
    });
  }, [brushSettings, width, height, onDrawingStateChange]);

  // Handle mouse move
  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !currentStroke) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const point = getCanvasCoordinates(event, canvas);
    
    if (!isValidPoint(point, width, height)) return;
    
    // Add point to current stroke
    const updatedStroke = {
      ...currentStroke,
      points: [...currentStroke.points, point],
    };
    
    setCurrentStroke(updatedStroke);
    
    // Draw the new line segment
    const context = getCanvasContext();
    if (!context) return;
    
    context.strokeStyle = updatedStroke.color;
    context.lineWidth = updatedStroke.size;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    
    const lastPoint = updatedStroke.points[updatedStroke.points.length - 2];
    context.beginPath();
    context.moveTo(lastPoint.x, lastPoint.y);
    context.lineTo(point.x, point.y);
    context.stroke();
  }, [isDrawing, currentStroke, width, height, getCanvasContext]);

  // Handle mouse up
  const handleMouseUp = useCallback(() => {
    if (!isDrawing || !currentStroke) return;
    
    setIsDrawing(false);
    console.log('Drawing ended');
    
    // Validate and add stroke to collection
    if (validateStroke(currentStroke)) {
      setStrokes(prev => [...prev, currentStroke]);
      onStrokeComplete?.(currentStroke);
      console.log('Stroke completed:', currentStroke);
    } else {
      console.warn('Invalid stroke, discarding');
    }
    
    setCurrentStroke(null);
    
    // Notify parent component
    onDrawingStateChange?.({
      isDrawing: false,
      currentStroke: null,
      mode: 'freehand',
      brushSettings,
    });
  }, [isDrawing, currentStroke, onStrokeComplete, onDrawingStateChange, brushSettings]);

  // Handle mouse leave
  const handleMouseLeave = useCallback(() => {
    if (isDrawing) {
      handleMouseUp();
    }
  }, [isDrawing, handleMouseUp]);

  // Load strokes from props
  const loadStrokes = useCallback((newStrokes: Stroke[]) => {
    setStrokes(newStrokes);
    console.log('Loaded strokes:', newStrokes.length);
  }, []);

  // Clear all strokes
  const clearStrokes = useCallback(() => {
    setStrokes([]);
    setCurrentStroke(null);
    clearCanvas();
    console.log('All strokes cleared');
  }, [clearCanvas]);

  // Get drawing data
  const getDrawingData = useCallback((): DrawingData => ({
    strokes,
    canvasWidth: width,
    canvasHeight: height,
    timestamp: Date.now(),
  }), [strokes, width, height]);

  // Expose methods to parent component
  React.useImperativeHandle(ref, () => ({
    clearStrokes,
    loadStrokes,
    getDrawingData,
    redrawStrokes,
  }));

  // Redraw strokes when they change
  useEffect(() => {
    redrawStrokes();
  }, [redrawStrokes]);

  // Redraw current stroke when it changes
  useEffect(() => {
    if (currentStroke) {
      drawCurrentStroke();
    }
  }, [currentStroke, drawCurrentStroke]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      className="border border-gray-300 rounded-lg cursor-crosshair bg-white max-w-full h-auto"
      style={{ touchAction: 'none' }}
      data-testid="drawing-canvas"
    />
  );
}); 