# TypeScript Drawing App

## Overview

As a software engineer passionate about modern web development, I wanted to explore TypeScript's capabilities by building an interactive drawing application. This project demonstrates my journey in learning TypeScript through practical application, focusing on type safety, object-oriented programming, and modern React patterns.

I developed a comprehensive drawing application using TypeScript and the HTML5 Canvas API, built with Next.js framework. This interactive web app allows users to create freehand drawings with customizable brush settings, save and load drawings, and export their artwork. The application showcases TypeScript's ability to enhance JavaScript development with strong typing, interfaces, and advanced language features.

My purpose for writing this software was to demonstrate mastery of TypeScript concepts including classes, interfaces, generics, and advanced type annotations while creating a practical, user-friendly drawing tool. The project incorporates modern React patterns with hooks, demonstrates asynchronous programming with async/await, and includes comprehensive unit testing with Jest.

[Software Demo Video](https://youtu.be/QYbd9EPBvEU)

## Development Environment

I used a modern development stack with Visual Studio Code as my primary IDE, leveraging its excellent TypeScript support and integrated debugging capabilities. The project was built using Node.js version 16.20.2 and npm for package management.

The core technology stack includes TypeScript 5.x for type-safe development, Next.js 14 with App Router for the React framework, and Tailwind CSS for styling. For testing, I implemented Jest with React Testing Library to ensure code quality and reliability. The development environment also includes ESLint and Prettier for code formatting and linting.

## Useful Websites

- [TypeScript Official Documentation](https://www.typescriptlang.org/docs/)
- [Next.js Documentation](https://nextjs.org/docs)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Jest Testing Framework](https://jestjs.io/docs/getting-started)
- [HTML5 Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Hooks Documentation](https://react.dev/reference/react)

## How to Run

### Prerequisites
- Node.js 16+ (recommended 18+)
- npm or yarn package manager

### Installation Steps

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd drawing-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Building for Production
```bash
# Build the application
npm run build

# Start production server
npm start
```

## Future Work

- Implement undo/redo functionality with a command pattern
- Add more brush types (pencil, marker, spray paint)
- Create a layer system for complex drawings
- Add text and shape tools (rectangles, circles, lines)
- Implement collaborative drawing features
- Add drawing templates and backgrounds
- Create a gallery to save multiple drawings
- Add keyboard shortcuts for common actions
- Implement drawing export to SVG format
- Add touch support for mobile devices
