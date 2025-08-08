import {
  generateId,
  calculateDistance,
  isValidPoint,
  validateStroke,
  createStroke,
  getDefaultBrushSettings,
  validateBrushSettings,
  countTotalPointsRecursively, // Add this import
} from '../drawingUtils';
import { Point, Stroke, BrushSettings } from '@/types/drawing';

describe('drawingUtils', () => {
  describe('generateId', () => {
    it('should generate unique IDs', () => {
      const id1 = generateId();
      const id2 = generateId();
      
      expect(id1).toBeDefined();
      expect(id2).toBeDefined();
      expect(id1).not.toBe(id2);
      expect(typeof id1).toBe('string');
      expect(typeof id2).toBe('string');
    });
  });

  describe('calculateDistance', () => {
    it('should calculate distance between two points', () => {
      const point1: Point = { x: 0, y: 0 };
      const point2: Point = { x: 3, y: 4 };
      
      const distance = calculateDistance(point1, point2);
      
      expect(distance).toBe(5); // 3-4-5 triangle
    });

    it('should return 0 for same points', () => {
      const point: Point = { x: 5, y: 5 };
      
      const distance = calculateDistance(point, point);
      
      expect(distance).toBe(0);
    });

    it('should handle negative coordinates', () => {
      const point1: Point = { x: -3, y: -4 };
      const point2: Point = { x: 0, y: 0 };
      
      const distance = calculateDistance(point1, point2);
      
      expect(distance).toBe(5);
    });
  });

  describe('isValidPoint', () => {
    it('should return true for valid points within bounds', () => {
      const point: Point = { x: 100, y: 100 };
      const canvasWidth = 800;
      const canvasHeight = 600;
      
      const isValid = isValidPoint(point, canvasWidth, canvasHeight);
      
      expect(isValid).toBe(true);
    });

    it('should return true for points on the boundary', () => {
      const point: Point = { x: 800, y: 600 };
      const canvasWidth = 800;
      const canvasHeight = 600;
      
      const isValid = isValidPoint(point, canvasWidth, canvasHeight);
      
      expect(isValid).toBe(true);
    });

    it('should return false for points outside bounds', () => {
      const point: Point = { x: 900, y: 700 };
      const canvasWidth = 800;
      const canvasHeight = 600;
      
      const isValid = isValidPoint(point, canvasWidth, canvasHeight);
      
      expect(isValid).toBe(false);
    });

    it('should return false for negative coordinates', () => {
      const point: Point = { x: -10, y: -10 };
      const canvasWidth = 800;
      const canvasHeight = 600;
      
      const isValid = isValidPoint(point, canvasWidth, canvasHeight);
      
      expect(isValid).toBe(false);
    });
  });

  describe('validateStroke', () => {
    it('should return true for valid stroke', () => {
      const stroke: Stroke = {
        id: 'test-id',
        points: [{ x: 0, y: 0 }, { x: 10, y: 10 }],
        color: '#FF0000',
        size: 5,
        timestamp: Date.now(),
      };
      
      const isValid = validateStroke(stroke);
      
      expect(isValid).toBe(true);
    });

    it('should return false for stroke without id', () => {
      const stroke: Stroke = {
        id: '',
        points: [{ x: 0, y: 0 }, { x: 10, y: 10 }],
        color: '#FF0000',
        size: 5,
        timestamp: Date.now(),
      };
      
      const isValid = validateStroke(stroke);
      
      expect(isValid).toBe(false);
    });

    it('should return false for stroke without points', () => {
      const stroke: Stroke = {
        id: 'test-id',
        points: [],
        color: '#FF0000',
        size: 5,
        timestamp: Date.now(),
      };
      
      const isValid = validateStroke(stroke);
      
      expect(isValid).toBe(false);
    });

    it('should return false for stroke with invalid size', () => {
      const stroke: Stroke = {
        id: 'test-id',
        points: [{ x: 0, y: 0 }, { x: 10, y: 10 }],
        color: '#FF0000',
        size: 0,
        timestamp: Date.now(),
      };
      
      const isValid = validateStroke(stroke);
      
      expect(isValid).toBe(false);
    });

    it('should return false for stroke with size too large', () => {
      const stroke: Stroke = {
        id: 'test-id',
        points: [{ x: 0, y: 0 }, { x: 10, y: 10 }],
        color: '#FF0000',
        size: 101,
        timestamp: Date.now(),
      };
      
      const isValid = validateStroke(stroke);
      
      expect(isValid).toBe(false);
    });

    it('should return false for stroke with invalid color', () => {
      const stroke: Stroke = {
        id: 'test-id',
        points: [{ x: 0, y: 0 }, { x: 10, y: 10 }],
        color: 'red',
        size: 5,
        timestamp: Date.now(),
      };
      
      const isValid = validateStroke(stroke);
      
      expect(isValid).toBe(false);
    });
  });

  describe('createStroke', () => {
    it('should create a valid stroke', () => {
      const points: Point[] = [{ x: 0, y: 0 }, { x: 10, y: 10 }];
      const brushSettings: BrushSettings = {
        color: '#FF0000',
        size: 5,
      };
      
      const stroke = createStroke(points, brushSettings);
      
      expect(stroke.id).toBeDefined();
      expect(stroke.points).toEqual(points);
      expect(stroke.color).toBe(brushSettings.color);
      expect(stroke.size).toBe(brushSettings.size);
      expect(stroke.timestamp).toBeDefined();
      expect(validateStroke(stroke)).toBe(true);
    });

    it('should create a deep copy of points', () => {
      const points: Point[] = [{ x: 0, y: 0 }, { x: 10, y: 10 }];
      const brushSettings: BrushSettings = {
        color: '#FF0000',
        size: 5,
      };
      
      const stroke = createStroke(points, brushSettings);
      
      // Modify original points
      points[0].x = 999;
      
      expect(stroke.points[0].x).toBe(0); // Should not be affected
    });
  });

  describe('getDefaultBrushSettings', () => {
    it('should return default brush settings', () => {
      const settings = getDefaultBrushSettings();
      
      expect(settings).toEqual({
        color: '#000000',
        size: 2,
      });
    });
  });

  describe('validateBrushSettings', () => {
    it('should return true for valid brush settings', () => {
      const settings: BrushSettings = {
        color: '#FF0000',
        size: 5,
      };
      
      const isValid = validateBrushSettings(settings);
      
      expect(isValid).toBe(true);
    });

    it('should return false for invalid size', () => {
      const settings: BrushSettings = {
        color: '#FF0000',
        size: 0,
      };
      
      const isValid = validateBrushSettings(settings);
      
      expect(isValid).toBe(false);
    });

    it('should return false for size too large', () => {
      const settings: BrushSettings = {
        color: '#FF0000',
        size: 101,
      };
      
      const isValid = validateBrushSettings(settings);
      
      expect(isValid).toBe(false);
    });

    it('should return false for invalid color format', () => {
      const settings: BrushSettings = {
        color: 'red',
        size: 5,
      };
      
      const isValid = validateBrushSettings(settings);
      
      expect(isValid).toBe(false);
    });
  });
}); 

describe('Recursive Functions', () => {
  const mockStrokes: Stroke[] = [
    {
      id: '1',
      points: [{ x: 0, y: 0 }, { x: 10, y: 10 }, { x: 20, y: 20 }],
      color: '#FF0000',
      size: 5,
      timestamp: Date.now()
    },
    {
      id: '2',
      points: [{ x: 30, y: 30 }, { x: 40, y: 40 }],
      color: '#00FF00',
      size: 3,
      timestamp: Date.now()
    },
    {
      id: '3',
      points: [{ x: 50, y: 50 }],
      color: '#0000FF',
      size: 8,
      timestamp: Date.now()
    }
  ];

  describe('countTotalPointsRecursively', () => {
    it('should count total points recursively', () => {
      const result = countTotalPointsRecursively(mockStrokes);
      
      expect(result).toBe(6); // 3 + 2 + 1 = 6 points total
    });

    it('should handle empty strokes array', () => {
      const result = countTotalPointsRecursively([]);
      
      expect(result).toBe(0);
    });

    it('should handle single stroke', () => {
      const singleStroke = [mockStrokes[0]];
      const result = countTotalPointsRecursively(singleStroke);
      
      expect(result).toBe(3);
    });
  });
}); 