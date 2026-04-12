# 🍽️ Culina | Recipe Finder Web App

A clean, responsive, and dynamic web application that allows users to discover, search, filter, sort, and save delicious recipes from around the world. Developed as part of a Web Development Milestone Project, this application meets all requirements for Milestone 3, Milestone 4, and multiple Bonus objectives.

## 🚀 Live Features

### Core Capabilities
- **API Integration:** Dynamically fetches recipe data from the [TheMealDB public API](https://www.themealdb.com/api.php).
- **Responsive Layout:** fully functional and visually polished across Mobile, Tablet, and Desktop, built utilizing modern CSS Flexbox and Grid.
- **Glassmorphism Interface:** Aesthetic, smooth, and modern UI.

### Interactive Elements (Array Higher-Order Functions Constraint)
*Note: All data manipulation is strictly handled utilizing `map()`, `filter()`, `reduce()`, `find()`, and `sort()`. Traditional `for`/`while` loops are strictly avoided across the application logic.*
- **Search:** Real-time data search via `Array.prototype.filter()`.
- **Filtering:** Dropdown filtering by category implemented via `Array.prototype.filter()`.
- **Sorting:** Allows users to arrange recipe items Alphabetically (A-Z / Z-A) employing `Array.prototype.sort()`.
- **DOM Rendering:** Dynamically constructs recipe HTML via `Array.prototype.map().join('')` mapping.
- **Favorites Management**: Uses `Array.prototype.includes()` and `Array.prototype.filter()`.

### ⭐️ Bonus Features Packaged
- **Debouncing:** Search input listens dynamically to keystrokes but uses a `setTimeout` debounce wrapper (300ms) to ensure optimal browser performance and mitigate aggressive function calls.
- **Pagination:** Handles large returned arrays dynamically, chopping results out visually page-by-page rendering only 8 elements at a time.
- **Loading Indicators:** CSS-powered animated spinner seamlessly triggers during async data fetching.
- **Local Storage Management:** Localized persistence for user "Favorites" (Array of Meal IDs) and User Theme preference. Data persists seamlessly across browser reloads.
- **Theme Toggle:** Effortless Light & Dark mode toggle. CSS Variables adjust palettes organically.

## ⚙️ Tech Stack
- **HTML5:** Semantic architecture.
- **CSS3:** Vanilla advanced CSS with CSS Variables, Flexbox, Grid Layouts, and keyframe animations.
- **JavaScript (ES6+):** Pure Vanilla JS adopting `async/await`, Promises, Higher-Order Array manipulation, string templates, arrow functions, and ES6 closures.

## 💻 Running Locally

1. Clone or download the repository to your local machine.
2. Open the `index.html` file using your web browser or utilize an extension like **Live Server** on VS Code.
3. No build steps (Webpack/NPM) or server-side requirements are required, allowing for ultra-portable usage.

## 📂 Project Structure
```bash
.
├── index.html    # Core markup
├── style.css     # Theming, layout, and component styling 
├── script.js     # API fetching, logic, pagination, event listeners 
└── README.md     # Documentation
```

## 📅 Final Submission Documentation
- **Clean Code Constraints Met Check:**
    - Usage of `forEach()`, `for`, and `while`: Count = `0`.
    - Usage of descriptive block variables (`let`, `const`) and camelCase naming conventions.
    - Code is modularized into discrete responsibilities: DOM interactions, `localStorage` extraction, parsing, and initialization flows.

Enjoy the application and happy cooking!
