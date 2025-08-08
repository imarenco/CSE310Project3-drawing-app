export interface Point {
  x: number;
  y: number;
}

export interface Stroke {
  id: string;
  points: Point[];
  color: string;
  size: number;
  timestamp: number;
}

export interface BrushSettings {
  color: string;
  size: number;
}

export interface DrawingData {
  strokes: Stroke[];
  canvasWidth: number;
  canvasHeight: number;
  timestamp: number;
}

export interface CanvasDimensions {
  width: number;
  height: number;
}

export type DrawingMode = 'freehand' | 'line' | 'rectangle' | 'circle';

export interface DrawingState {
  isDrawing: boolean;
  currentStroke: Stroke | null;
  mode: DrawingMode;
  brushSettings: BrushSettings;
} 