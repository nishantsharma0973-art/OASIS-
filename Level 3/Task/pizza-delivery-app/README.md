# Crust & Co. — Pizza Delivery Home Page

This delivers the **Home page** of the full pizza delivery app spec, built to real production standards, with a working backend behind it. Everything else in the original spec (Menu, Pizza Builder, Auth, Admin, Orders, Sockets, Razorpay, Cron jobs) is scaffolded in the folder structure but **not yet built** — build them page by page from here.

## What's included

**Frontend** (`/client`) — React 18 + Vite + Tailwind CSS + Framer Motion + React Router + Axios + React Hot Toast
- Sticky Apple-style navbar with scroll blur
- Hero section with the signature animation: an SVG pizza that assembles itself layer by layer (base → sauce → cheese → toppings) on load, with floating step labels and steam
- Featured pizzas grid, fetched live from the API (falls back to sample data if the API isn't running, so the page never looks broken)
- "How it works" — the real 6-step build flow from the spec
- Why-us feature grid, testimonials (also API-backed), closing CTA, footer

**Backend** (`/server`) — Node.js + Express + Mongoose
- `GET /api/pizzas/featured` — pizzas marked featured/bestseller for the Home page
- `GET /api/pizzas` — all pizzas (for the future Menu page)
- `GET /api/testimonials` — testimonials for the Home page
- Mongoose models for `Pizza` and `Testimonial`
- Seed script with realistic sample data

## Run it locally

### 1. Backend
```bash
cd server
npm install
cp .env.example .env   # then fill in your MongoDB Atlas connection string
npm run seed            # populates sample pizzas + testimonials
npm run dev              # starts on http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm run dev               # starts on http://localhost:5173
```

Open `http://localhost:5173`. If the backend isn't running yet, the page still renders fully using built-in fallback data — connect the API whenever you're ready.

## Design decisions

- Colors and fonts follow your spec exactly: `#E63946` primary, `#FFB703` secondary, `#FFF8F2` background, `#1F2937` text, `#10B981` success — Poppins for display type, Inter for body.
- The hero animation is the page's signature moment: instead of a generic product photo, the pizza **builds itself** on load (the same crust → sauce → cheese → toppings sequence as your Pizza Builder), so the hero previews the core product interaction before the visitor even scrolls.
- "How it works" uses real numbered steps (01–06) because they map to an actual sequence — the build flow — not decoration.
- Motion is deliberate and front-loaded: one orchestrated hero sequence, then quiet scroll-reveals elsewhere. `prefers-reduced-motion` is respected globally in `index.css`.

## Suggested build order for the rest of the app

1. Menu page (reuses `PizzaCard` + `getAllPizzas`)
2. Auth pages (Login/Register/Verify/Forgot/Reset) + JWT middleware on the server
3. Pizza Builder (the 6-step flow) + Cart + Checkout + Razorpay
4. User Dashboard + Order Tracking (Socket.IO)
5. Admin Dashboard, Inventory, Analytics, Cron-based low-stock emails

## Folder structure
```
pizza-delivery-app/
├── client/
│   └── src/
│       ├── pages/Home.jsx
│       ├── components/        Navbar, Hero, FeaturedPizzas, PizzaCard,
│       │                      HowItWorks, WhyUs, Testimonials, CTA, Footer
│       └── services/api.js
└── server/
    ├── models/                Pizza.js, Testimonial.js
    ├── controllers/           pizzaController.js, testimonialController.js
    ├── routes/                pizzaRoutes.js, testimonialRoutes.js
    ├── seed/seedData.js
    └── server.js
```
