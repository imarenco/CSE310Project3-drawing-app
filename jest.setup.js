// Learn more: https://github.com/testing-library/jest-dom
import '@testing-library/jest-dom'

// Mock canvas for testing
HTMLCanvasElement.prototype.getContext = jest.fn(() => ({
  beginPath: jest.fn(),
  moveTo: jest.fn(),
  lineTo: jest.fn(),
  stroke: jest.fn(),
  strokeStyle: '',
  lineWidth: 1,
  clearRect: jest.fn(),
  fillRect: jest.fn(),
  toDataURL: jest.fn(() => 'data:image/png;base64,mock'),
})) 