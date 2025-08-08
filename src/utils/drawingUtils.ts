import { Point, Stroke, DrawingData, BrushSettings } from '@/types/drawing';

/**
 * Generate a unique ID for strokes
 */
export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

/**
 * Calculate distance between two points
 */
export const calculateDistance = (point1: Point, point2: Point): number => {
  const dx = point2.x - point1.x;
  const dy = point2.y - point1.y;
  return Math.sqrt(dx * dx + dy * dy);
};

/**
 * Validate if a point is within canvas bounds
 */
export const isValidPoint = (point: Point, canvasWidth: number, canvasHeight: number): boolean => {
  return point.x >= 0 && point.x <= canvasWidth && point.y >= 0 && point.y <= canvasHeight;
};

/**
 * Validate stroke data
 */
export const validateStroke = (stroke: Stroke): boolean => {
  if (!stroke.id || !stroke.points || stroke.points.length === 0) {
    return false;
  }
  
  if (stroke.size <= 0 || stroke.size > 100) {
    return false;
  }
  
  if (!stroke.color || !/^#[0-9A-F]{6}$/i.test(stroke.color)) {
    return false;
  }
  
  return true;
};

/**
 * Get canvas coordinates from mouse event
 */
export const getCanvasCoordinates = (
  event: React.MouseEvent<HTMLCanvasElement>,
  canvas: HTMLCanvasElement
): Point => {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top,
  };
};

/**
 * Create a new stroke
 */
export const createStroke = (
  points: Point[],
  brushSettings: BrushSettings
): Stroke => {
  return {
    id: generateId(),
    points: points.map(point => ({ ...point })),
    color: brushSettings.color,
    size: brushSettings.size,
    timestamp: Date.now(),
  };
};

/**
 * Save drawing data to localStorage (simulated async)
 */
export const saveDrawing = async (drawingData: DrawingData): Promise<boolean> => {
  try {
    console.log('Saving drawing...', drawingData);
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 100));
    
    localStorage.setItem('drawing-app-data', JSON.stringify(drawingData));
    console.log('Drawing saved successfully');
    return true;
  } catch (error) {
    console.error('Error saving drawing:', error);
    return false;
  }
};

/**
 * Load drawing data from localStorage (simulated async)
 */
export const loadDrawing = async (): Promise<DrawingData | null> => {
  try {
    console.log('Loading drawing...');
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 100));
    
    const savedData = localStorage.getItem('drawing-app-data');
    if (!savedData) {
      console.log('No saved drawing found');
      return null;
    }
    
    const drawingData: DrawingData = JSON.parse(savedData);
    console.log('Drawing loaded successfully');
    return drawingData;
  } catch (error) {
    console.error('Error loading drawing:', error);
    return null;
  }
};

/**
 * Clear all saved drawings
 */
export const clearSavedDrawing = async (): Promise<boolean> => {
  try {
    console.log('Clearing saved drawing...');
    
    // Simulate async operation
    await new Promise(resolve => setTimeout(resolve, 50));
    
    localStorage.removeItem('drawing-app-data');
    console.log('Saved drawing cleared successfully');
    return true;
  } catch (error) {
    console.error('Error clearing saved drawing:', error);
    return false;
  }
};

/**
 * Export drawing as image data URL
 */
export const exportDrawing = (canvas: HTMLCanvasElement): string => {
  return canvas.toDataURL('image/png');
};

/**
 * Get default brush settings
 */
export const getDefaultBrushSettings = (): BrushSettings => ({
  color: '#000000',
  size: 2,
});

/**
 * Validate brush settings
 */
export const validateBrushSettings = (settings: BrushSettings): boolean => {
  return (
    settings.size > 0 &&
    settings.size <= 100 &&
    /^#[0-9A-F]{6}$/i.test(settings.color)
  );
}; 

/**
 * RECURSIVE FUNCTION: Count total points in all strokes recursively
 * This function demonstrates recursion by counting points in a list of strokes
 */
export const countTotalPointsRecursively = (
  strokes: Stroke[],
  index: number = 0,
  totalPoints: number = 0
): number => {
  // Base case: no more strokes to process
  if (index >= strokes.length) {
    console.log(`Recursive counting complete. Total points: ${totalPoints}`);
    return totalPoints;
  }

  const currentStroke = strokes[index];
  console.log(`Recursively counting stroke ${index + 1}/${strokes.length}: ${currentStroke.points.length} points`);

  // Recursive case: add current stroke points and continue with next stroke
  return countTotalPointsRecursively(
    strokes,
    index + 1,
    totalPoints + currentStroke.points.length
  );
}; 