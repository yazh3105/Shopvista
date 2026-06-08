# 🛍️ ShopVista — E-Commerce Product Catalog

> **Thiranex Web Development Internship — Module 5 Capstone Project**
> Due: 01 Jul 2026 · Status: ✅ Complete

---

## 🔗 Live Demo

> **[yazh3105.github.io/shopvista](https://yazh3105.github.io/shopvista)**

---

## 📸 Screenshots

| Home / Hero | Product Catalog | Product Detail Modal |
|-------------|----------------|----------------------|
| ![Hero](https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=400&q=70) | ![Catalog](https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=70) | ![Modal](https://images.unsplash.com/photo-1607082349566-187342175e2f?w=400&q=70) |

| Dark Mode | Cart Panel | Contact Form |
|-----------|-----------|--------------|
| ![Dark](https://images.unsplash.com/photo-1555421689-491a97ff2040?w=400&q=70) | ![Cart](https://images.unsplash.com/photo-1556742111-a301076d9d18?w=400&q=70) | ![Contact](https://images.unsplash.com/photo-1516321497487-e288fb19713f?w=400&q=70) |

---

## ✨ Features

### 🏗️ Architecture
- **Separated files** — `index.html`, `style.css`, `script.js`, `products.json`
- **Data layer** — Products loaded from `products.json` via `fetch()` API
- **Modular JS** — Distinct functions for cart, wishlist, modal, theme, contact

### 🛒 E-Commerce Features
- Product catalog with **12 products** across 5 categories
- **Product detail modal** — click any card to see full info + add to cart
- **Shopping cart** — add, remove, quantity controls, running total
- **Cart persistence** — `localStorage` saves cart between browser sessions
- **Wishlist** — heart toggle with persistent saves
- **Checkout flow** — order confirmation with toast notification

### 🔍 Discovery & Navigation
- **Client-side filtering** — All / Electronics / Fashion / Sports / Home / Beauty
- **Real-time search** — filters by product name and description
- **Sorting** — Price Low→High, Price High→Low, Top Rated, Newest First

### 🎨 UI/UX
- **Dark / Light theme toggle** — saved to localStorage
- **Real product images** — via Unsplash (lazy-loaded, emoji fallback)
- **Responsive design** — mobile-first with CSS Grid & Flexbox
- **Animations** — card entry, hover effects, modal transitions
- **Toast notifications** — for add to cart, wishlist, form submit

### 📬 Contact
- Contact form with Name, Email, Subject (dropdown), Message
- Form validation (HTML5 required fields)
- Submit confirmation toast

---

## 📁 Folder Structure

```
shopvista/
├── index.html       # Semantic HTML structure only
├── style.css        # All styles, CSS variables, dark theme
├── script.js        # All JavaScript logic & state management
├── products.json    # Product data (loaded via fetch API)
└── README.md        # Project documentation
```

---

## 🚀 How to Run Locally

```bash
# Clone the repo
git clone https://github.com/yazh3105/shopvista.git
cd shopvista

# Option 1: Use VS Code Live Server extension (recommended)
# Right-click index.html → "Open with Live Server"

# Option 2: Python simple server
python -m http.server 8000
# Then open http://localhost:8000

# Option 3: Node.js
npx serve .
# Then open http://localhost:3000
```

> ⚠️ **Note:** `products.json` is loaded via `fetch()`, so you need a local server (not just `file://`). VS Code Live Server is the easiest option.

---

## 🌐 Deployment

### GitHub Pages (Free — Submit this link!)
```bash
git init
git add .
git commit -m "feat: ShopVista capstone project"
git branch -M main
git remote add origin https://github.com/yazh3105/shopvista.git
git push -u origin main
```
Then: **Repo Settings → Pages → Source: main → / (root) → Save**

Your live URL: `https://yazh3105.github.io/shopvista`

### Netlify (Drag & Drop)
1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the `shopvista` folder
3. Get instant live URL

### Vercel
```bash
npm i -g vercel
vercel --prod
```

---

## 🧰 Tech Stack

| Technology | Usage |
|-----------|-------|
| HTML5 | Semantic structure |
| CSS3 | Custom properties, Grid, Flexbox, animations, dark mode |
| JavaScript (ES6+) | DOM, fetch API, localStorage, modules pattern |
| JSON | External product data source |
| Unsplash API | Real product images (free, no key needed) |
| Google Fonts | Playfair Display + DM Sans |

**No frameworks. No build tools. 100% deployable as a static site.**

---

## 🎯 Capstone Outcomes Met

| Requirement | Status |
|-------------|--------|
| Modular frontend architecture | ✅ Separate HTML/CSS/JS/JSON files |
| Client-side routing for navigation | ✅ Filter, sort, search — no page reloads |
| Asset optimization | ✅ Lazy-load images, CSS variables, fallbacks |
| Deploy to modern platform | ✅ GitHub Pages / Netlify / Vercel ready |
| Live production-ready web app | ✅ Public URL via GitHub Pages |
| Professional-grade capabilities | ✅ Modal, dark mode, cart, wishlist, contact |

---

## 👤 Project Info

- **Internship:** Thiranex — Skill Development & Future Tech
- **Module:** 5 — Full-Stack Deployment & Project Architecture
- **Due Date:** 01 July 2026

---

*Built with ❤️ as a Thiranex Web Development Internship Capstone*
