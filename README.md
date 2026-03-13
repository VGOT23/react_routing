# React Router Demo Application

## Project Overview

This project is a simple **React Single Page Application (SPA)** built using **React + Vite**.
It demonstrates how **client-side routing** works using **React Router**. The application contains multiple pages and navigation between them without reloading the browser.

The main purpose of the project is to understand:

* React project structure
* Component-based architecture
* Client-side routing
* Basic React hooks
* Modular UI development

---

# Technologies Used

* React
* Vite
* React Router
* JavaScript (ES6+)
* CSS

---

# Project Structure

```
project-folder
│
├── public
│
├── src
│   ├── assets
│   │   └── react.svg
│   │
│   ├── pages
│   │   ├── Home.jsx
│   │   └── About.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   ├── App.css
│   └── index.css
│
├── index.html
├── package.json
└── vite.config.js
```

## Folder Explanation

| File/Folder             | Description                                        |
| ----------------------- | -------------------------------------------------- |
| **main.jsx**            | Entry point of the React application               |
| **App.jsx**             | Main component that manages routing and layout     |
| **pages/**              | Contains page-level components like Home and About |
| **assets/**             | Stores static resources such as images             |
| **App.css / index.css** | Styling files                                      |
| **index.html**          | Root HTML file where React mounts                  |

---

# Application Flow

```
index.html
   ↓
main.jsx
   ↓
App.jsx
   ↓
React Router
   ↓
Home / About pages
```

The router checks the URL path and renders the correct component without refreshing the page.

---

# Routing Implementation

Routing is implemented using **React Router**.

Example routes used in the application:

```
/        → Home Page
/about   → About Page
```

`BrowserRouter`, `Routes`, and `Route` are used to control navigation between pages.

---

# React Hooks Used

### useLocation()

Purpose:

* Detects the current URL path.
* Helps highlight the active navigation link.

Example concept:

```javascript
const location = useLocation();
```

---

# Key Concepts Demonstrated

* Component-based architecture
* React Router navigation
* Dynamic rendering using arrays and `.map()`
* Separation of concerns in project structure
* Reusable UI components

---

# Possible Improvements

The current project is suitable for learning, but it can be improved by:

1. Creating a **components folder** for reusable UI components.
2. Implementing **lazy loading for routes** to improve performance.
3. Adding **error handling** (404 page).
4. Using better **state management** for larger applications.

---

# Installation and Setup

Clone the repository and install dependencies.

```
git clone <repository-link>
cd project-folder
npm install
```

Run the development server:

```
npm run dev
```

Open the browser and navigate to:

```
http://localhost:5173
```

---

# Learning Outcome

This project helps understand how **React applications are structured**, how **routing works in a SPA**, and how to organize code for **scalable frontend development**.
