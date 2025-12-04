# CASUALSUA — Curated Streetwear Demo Store

## Overview
CASUALSUA is a portfolio-ready demo for a premium streetwear e-commerce experience tailored to Europe. It ships a polished landing, product browsing, cart, and checkout flow with multilingual support (UA / EN / PL) and adaptive UI that feels like a real shop.

## Features
- Multilingual UI: UA / EN / PL with instant text/placeholder switching.
- Product interactions: size selection on product pages, add/remove items from cart, persistent cart via localStorage.
- Checkout flow: full form for contact, delivery, payment, and comment; submits order data to Telegram (demo mode, no real payment).
- UI/UX polish: light/dark-ready styles, soft shadows, animated reveals, mobile-friendly layout.
- Portfolio focus: realistic behavior while remaining static and easy to host.

## Pages
- Home (`index.html`): hero, highlights, drop showcase.
- Shop (`index.html#shop`): product grid with filters and sorting.
- Product (`product.html`): product details, size selection, add to cart.
- Cart (drawer): slide-in cart with quantity controls and totals.
- Checkout (`checkout.html`): multilingual form, order summary, Telegram submission modal (demo).

## Tech Stack
- HTML, CSS, Vanilla JavaScript
- Responsive / mobile-first layout
- localStorage for cart and language persistence
- IntersectionObserver for reveal animations
- No backend required; Telegram sendMessage API used in demo checkout

## Future Improvements
- Real payment integration (Stripe/PayPal) and shipping providers.
- Server-side cart and inventory sync.
- Analytics, A/B tests for conversion elements.
- SEO polish with structured data and richer meta previews.
