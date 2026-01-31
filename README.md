# Expense Tracker (Vanilla JavaScript)

A simple expense tracker built using vanilla JavaScript that allows users to add, view, and track expenses with persistent storage.

## Features
- Add expenses with name and amount
- Automatically calculate total expenses
- Persist expenses using `localStorage`
- Data remains after page refresh
- Clean and minimal UI
- DOM updates driven by application state

## Tech Stack
- HTML
- CSS
- Vanilla JavaScript

## How It Works
- Expenses are stored in an array as objects
- The array is saved to `localStorage` after every update
- On page load, data is restored from `localStorage`
- UI is rendered based on the current state of the expenses array

## What I Learned
- Working with arrays of objects
- Using `localStorage` with `JSON.stringify` and `JSON.parse`
- State-driven UI rendering
- Event handling and form validation
- Separating data logic from DOM rendering

## Possible Improvements
- Edit expense feature
- Category-based expenses
- Monthly summaries
- Charts for expense visualization

---

Built as a learning project to strengthen JavaScript fundamentals and state management concepts.
