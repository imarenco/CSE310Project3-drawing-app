import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { DrawingCanvas } from '../DrawingCanvas';
import { BrushSettings, Stroke } from '@/types/drawing';

// Mock the canvas context
const mockContext = {
  beginPath: jest.fn(),
  moveTo: jest.fn(),
  lineTo: jest.fn(),
  stroke: jest.fn(),
  clearRect: jest.fn(),
  strokeStyle: '',
  lineWidth: 1,
  lineCap: 'round',
  lineJoin: 'round',
};

const mockGetContext = jest.fn(() => mockContext);

// Mock canvas element
Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
  value: mockGetContext,
});

Object.defineProperty(HTMLCanvasElement.prototype, 'getBoundingClientRect', {
  value: () => ({ left: 0, top: 0 }),
});

describe('DrawingCanvas', () => {
  const defaultProps = {
    width: 800,
    height: 600,
    brushSettings: {
      color: '#000000',
      size: 2,
    } as BrushSettings,
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders canvas element', () => {
    render(<DrawingCanvas {...defaultProps} />);
    
    const canvas = screen.getByTestId('drawing-canvas');
    expect(canvas).toBeInTheDocument();
    expect(canvas).toHaveAttribute('width', '800');
    expect(canvas).toHaveAttribute('height', '600');
  });

  it('initializes canvas context on mount', () => {
    render(<DrawingCanvas {...defaultProps} />);
    
    expect(mockGetContext).toHaveBeenCalledWith('2d');
  });

  it('handles mouse down event', () => {
    const onDrawingStateChange = jest.fn();
    render(
      <DrawingCanvas 
        {...defaultProps} 
        onDrawingStateChange={onDrawingStateChange}
      />
    );
    
    const canvas = screen.getByTestId('drawing-canvas');
    
    fireEvent.mouseDown(canvas, { clientX: 100, clientY: 100 });
    
    expect(onDrawingStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        isDrawing: true,
        mode: 'freehand',
        brushSettings: defaultProps.brushSettings,
      })
    );
  });

  it('handles mouse move event when drawing', () => {
    const onDrawingStateChange = jest.fn();
    render(
      <DrawingCanvas 
        {...defaultProps} 
        onDrawingStateChange={onDrawingStateChange}
      />
    );
    
    const canvas = screen.getByTestId('drawing-canvas');
    
    // Start drawing
    fireEvent.mouseDown(canvas, { clientX: 100, clientY: 100 });
    
    // Move mouse
    fireEvent.mouseMove(canvas, { clientX: 150, clientY: 150 });
    
    expect(mockContext.beginPath).toHaveBeenCalled();
    expect(mockContext.moveTo).toHaveBeenCalled();
    expect(mockContext.lineTo).toHaveBeenCalled();
    expect(mockContext.stroke).toHaveBeenCalled();
  });

  it('handles mouse up event', () => {
    const onStrokeComplete = jest.fn();
    const onDrawingStateChange = jest.fn();
    
    render(
      <DrawingCanvas 
        {...defaultProps} 
        onStrokeComplete={onStrokeComplete}
        onDrawingStateChange={onDrawingStateChange}
      />
    );
    
    const canvas = screen.getByTestId('drawing-canvas');
    
    // Start drawing
    fireEvent.mouseDown(canvas, { clientX: 100, clientY: 100 });
    
    // End drawing
    fireEvent.mouseUp(canvas);
    
    expect(onDrawingStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        isDrawing: false,
        currentStroke: null,
      })
    );
  });

  it('handles mouse leave event', () => {
    const onDrawingStateChange = jest.fn();
    
    render(
      <DrawingCanvas 
        {...defaultProps} 
        onDrawingStateChange={onDrawingStateChange}
      />
    );
    
    const canvas = screen.getByTestId('drawing-canvas');
    
    // Start drawing
    fireEvent.mouseDown(canvas, { clientX: 100, clientY: 100 });
    
    // Leave canvas
    fireEvent.mouseLeave(canvas);
    
    expect(onDrawingStateChange).toHaveBeenCalledWith(
      expect.objectContaining({
        isDrawing: false,
        currentStroke: null,
      })
    );
  });

  it('ignores mouse move when not drawing', () => {
    render(<DrawingCanvas {...defaultProps} />);
    
    const canvas = screen.getByTestId('drawing-canvas');
    
    // Move mouse without starting to draw
    fireEvent.mouseMove(canvas, { clientX: 150, clientY: 150 });
    
    expect(mockContext.beginPath).not.toHaveBeenCalled();
    expect(mockContext.stroke).not.toHaveBeenCalled();
  });

  it('validates points within canvas bounds', () => {
    const onDrawingStateChange = jest.fn();
    render(
      <DrawingCanvas 
        {...defaultProps} 
        onDrawingStateChange={onDrawingStateChange}
      />
    );
    
    const canvas = screen.getByTestId('drawing-canvas');
    
    // Try to draw outside canvas bounds
    fireEvent.mouseDown(canvas, { clientX: 900, clientY: 700 });
    
    expect(onDrawingStateChange).not.toHaveBeenCalled();
  });

  it('applies brush settings to drawing context', () => {
    const customBrushSettings: BrushSettings = {
      color: '#FF0000',
      size: 5,
    };
    
    render(<DrawingCanvas {...defaultProps} brushSettings={customBrushSettings} />);
    
    const canvas = screen.getByTestId('drawing-canvas');
    
    fireEvent.mouseDown(canvas, { clientX: 100, clientY: 100 });
    fireEvent.mouseMove(canvas, { clientX: 150, clientY: 150 });
    
    expect(mockContext.strokeStyle).toBe(customBrushSettings.color);
    expect(mockContext.lineWidth).toBe(customBrushSettings.size);
  });
}); 