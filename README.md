# React Context API – Todo &amp; Counter App

This is a simple React app, built with Vite, that shows how to handle synchronized Todo and Counter states using the React Context API. The Todo and Counter logic are both in one Context file, so it's simpler to share and handle global state across pages.

## Features

*   Global state handling using React Context API
*   Todo functions:

    *   Add todos
    *   Delete todos
    *   Mark todos done
*   Counter functions:

    *   Increase counter
    *   Decrease counter
    *   Reset counter
*   Shared state from one context across pages
*   Page-based routing
*   Built with Vite for fast work

## Project Structure

```
├── src
│   ├── context
│   │   └── todoContext.jsx   # Single context for Todo + Counter
│   ├── pages
│   │   ├── counter.jsx       # Counter page
│   │   ├── todo.jsx          # Todo page
│   │   ├── todoId.jsx        # Single Todo details page
│   │   └── layout.jsx        # Shared layout
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Context Design

All global states and logic are inside `todoContext.jsx`:

*   Shared `TodoContext` provider
*   Handles:

    *   Todo list state
    *   Counter state
*   Puts out state values and handler functions to all parts

This way, we don't use many context providers and we keep related global logic in one spot.

## Pages

*   **Todo Page (`/todo`)**

    Shows the todo list with options to add, delete, and mark as complete.
*   **Todo Details Page (`/todo/:id`)**

    Shows details for one todo item.
*   **Counter Page (`/counter`)**

    Shows a counter with increase, decrease, and reset actions.

## Tech

*   React
*   React Context API
*   Vite
*   Ant design(antd)
*   JavaScript (JSX)
*   CSS

## Get Started

### 1. Clone the code

```bash
git clone https://github.com/damirsaidov/contextTodo.git
cd contextTodo
```

### 2. Install

```bash
npm install
```

### 3. Run

```bash
npm run dev
```

The app will be here:

```
http://localhost:5173
```

## Learning

This project is good for learning:

*   How to use React Context API well
*   How to handle multiple features from one context
*   How to share global state across pages
*   Clean project setup in React

## License

This project is open-source and uses the MIT License.
