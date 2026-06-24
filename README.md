# 🎓 Edu Learn - E-Learning Course Storefront

Edu Learn is a modern, responsive, and interactive e-learning storefront application built with pure HTML5, CSS3, and Vanilla JavaScript. The platform dynamically renders courses from a JSON data source and features a fully functional e-commerce shopping cart system with persistent local storage.

## 🚀 Features

- **Dynamic Product Rendering**: Automatically fetches and displays 8 unique web development courses from a local JSON database.
- **Advanced Shopping Cart System**: 
  - Add/remove items with real-time total price and counter badge updates.
  - Increment or decrement item quantities directly inside the cart.
  - Context-aware UI button states (automatically switches to "In Cart" and disables clicking when a course is selected).
- **Persistent State Management**: Uses `localStorage` to save your cart items so they won't disappear when the page refreshes.
- **Premium Sliding Sidebars**: Includes smooth sliding animations for both the shopping cart and the mobile sidebar menu.
- **Glassmorphic UI Design**: Modern backdrop blur effects on modals, sidebars, and banners for a sleek aesthetic.

---

## 🛠️ Tech Stack

- **Frontend**: HTML5, CSS3 (Flexbox, Grid, Custom Variables)
- **Logic & State**: Vanilla JavaScript (ES6+ Async/Await, OOP Principles)
- **Icons**: Font Awesome v6

---

## ⚙️ How to Run Locally

- **1.Clone the repository:**: git clone (https://github.com/fachry-dev/e-course-web)
- **2.Launch with a Local Server:**: Because the app uses the JavaScript fetch() API to read products.json, opening index.html directly via double-click might trigger a CORS error.
- Recommended: Open the project in VS Code, right-click index.html, and select Open with Live Server.

---

## 📂 Project Structure

```text
Edu-Learn/
├── images/               # Asset folder for banner and course cover images
├── index.html            # Main semantic structural HTML file
├── style.css             # Unified modern stylesheet with mobile responsiveness
├── products.json         # Simulated database containing 8 course objects
└── app.js                # Core logic, DOM controllers, and state management
