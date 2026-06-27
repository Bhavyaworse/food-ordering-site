# FoodHub 🍔 — Mini Food Ordering Hub

A modern, dark-themed food ordering web app built with **React + Vite + Tailwind CSS**.

## Features

- 🍽️ **Menu Grid** — 12 food items with images, descriptions, prices, ratings, and category badges
- 🛒 **Cart Sidebar** — Persistent cart with item quantities (e.g., Smash Burger x2), subtotals, real-time updates
- 💰 **Live Price Calculation** — Subtotal, delivery fee (free above ₹499), promo code discount, total
- 🔢 **Live Cart Counter** — Badge on the cart button showing total items
- 🔍 **Search & Filter** — Filter by category or search by name/description
- 💾 **Persistent Storage** — Cart saved to localStorage, survives page refresh
- 🎟️ **Promo Code** — Use `FOODHUB10` for 10% off
- ✅ **Checkout Flow** — Confirm modal → success state with order ID
- 🍞 **Toast Notifications** — Item added feedback
- 📱 **Responsive** — Works on mobile and desktop (cart opens as overlay on mobile)

## Tech Stack

- React 18
- Vite 5
- Tailwind CSS 3
- CSS animations (slide-in, pop, fade-in)

## File Structure

```
food-ordering-hub/
├── public/
│   └── images/               # Local static food assets/icons
├── src/
│   ├── assets/
│   │   └── menuData.js       # Menu items data
│   ├── components/
│   │   ├── FoodCard.jsx      # Individual food grid item logic
│   │   ├── MenuGrid.jsx      # Renders list layout mapping FoodCards
│   │   └── CartSidebar.jsx   # Interactive item summary drawer
│   ├── App.jsx               # Application core / global cart state management
│   ├── index.css             # Base Tailwind CSS layout / global configurations
│   └── main.jsx              # React DOM injection point
├── .gitignore
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173)
