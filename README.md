# Task 6 – Fetch Data from API using useEffect

A clean, responsive, and performance-driven React application that connects with a remote REST API layer to ingest structured user data. This implementation highlights proper side-effect lifecycle management utilizing the `useEffect` hook, conditional state monitoring (`useState`), and dynamic list compilation.

## 🚀 Features

* **Automated API Lifecycle Hooks:** Fires an asynchronous fetch wrapper immediately upon component mounting via the `useEffect` hook.
* **Component Lifecycle States:** Tracks background operations natively through clear conditional rendering parameters (`loading` and `error`).
* **Dynamic Dataset Mapping:** Iterates smoothly over array payloads using the JavaScript `.map()` constructor to bind critical data targets securely into real-time table row views.
* **Separation of Concerns:** Separates application styles cleanly out of the core logic and into an isolated CSS stylesheet layout file (`Task6.css`).

## 📁 Project Structure

The layout features a completely self-contained modular component paradigm:
```text
src/
├── App.jsx        # Root application canvas injecting structural background properties
├── Task6.jsx      # Core view containing lifecycle engines and data tracking loops
└── Task6.css      # Separate stylesheet housing all table layouts and styling rules
