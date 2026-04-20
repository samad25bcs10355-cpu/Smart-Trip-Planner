# SmartTrip — AI Travel Planner

A Vite + React travel planning app with AI-powered chat, weather, packing lists, flights and budget planner.

## Project Structure

```
smarttrip/
├── index.html                      ← Vite entry point
├── vite.config.js
├── package.json
└── src/
    ├── main.jsx                    ← React root mount
    ├── App.jsx                     ← Root component + tab routing + shared state
    ├── index.css                   ← Global design system & CSS variables
    │
    ├── data/
    │   └── data.js                 ← Destinations, routes, IATA codes, airline colors
    │
    ├── utils/
    │   └── helpers.js              ← fmt(), makeFlights(), getRoute()
    │
    ├── api/
    │   └── claude.js               ← Anthropic API: getWeather, claudeChat, claudeJSON
    │
    └── components/
        ├── Navbar.jsx / .css       ← Sticky nav with tab switching
        ├── Discover.jsx / .css     ← Destination cards, search & filter
        ├── Planner.jsx / .css      ← AI chat concierge + packing list generator
        ├── Flights.jsx / .css      ← Flight search with airline routes
        ├── Budget.jsx  / .css      ← Budget planner with INR breakdown
        ├── Weather.jsx / .css      ← AI-powered weather by city
        └── Saved.jsx   / .css      ← Saved/favourited destinations
```

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## Build for Production

```bash
npm run build
npm run preview
```

## Features

- 🗺 **Discover** — Browse 9 destinations with landmark badges, filters & search
- ✨ **AI Planner** — Claude-powered travel chat concierge + smart packing list
- ✈ **Flights** — Real airline routes from major Indian airports, fares in ₹ INR
- 💰 **Budget** — Smart budget allocation across flights, hotels, food & activities
- 🌤 **Weather** — AI-powered weather for any city with 3-day forecast
- ♥ **Saved** — Heart destinations and manage your wishlist

## Tech Stack

- **Vite** — Build tool & dev server
- **React 18** — UI framework with hooks
- **Claude API** — AI chat, weather simulation, packing list generation
- **CSS Modules** — Per-component styles with CSS custom properties
