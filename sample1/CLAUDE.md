# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a simple TODO application built with vanilla JavaScript, HTML, and CSS. The app uses LocalStorage for data persistence.

## Architecture

### File Structure
- `index.html` - Main HTML structure with semantic markup
- `style.css` - Responsive CSS styling with modern design
- `app.js` - JavaScript application logic using class-based architecture

### Key Design Patterns
- **Class-based Architecture**: The `TodoApp` class encapsulates all application logic
- **Event-driven**: User interactions trigger methods that update state and re-render
- **LocalStorage Persistence**: Todos are saved to browser's LocalStorage on every change
- **Filtering**: Supports three filter modes (all, active, completed) without modifying the underlying data

### Data Model
Todos are stored as an array of objects with the following structure:
```javascript
{
  id: Number,        // Timestamp-based unique identifier
  text: String,      // Todo item text
  completed: Boolean // Completion status
}
```

## How to Run

Simply open `index.html` in a web browser. No build process or server required.

## Key Features

1. **Add Todos**: Enter text and click "追加" or press Enter
2. **Toggle Completion**: Click the checkbox to mark todos as complete/incomplete
3. **Delete Todos**: Click the "削除" button (appears on hover)
4. **Filter Todos**: Switch between all, active, and completed views
5. **Clear Completed**: Remove all completed todos at once
6. **Persistent Storage**: Data automatically saved to LocalStorage

## Code Conventions

- Use ES6+ features (classes, arrow functions, template literals)
- Event listeners are attached in the constructor via `attachEventListeners()`
- All state changes go through methods that call `saveTodos()` and `render()`
- The `render()` method rebuilds the entire todo list from current state
