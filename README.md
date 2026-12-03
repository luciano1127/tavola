# Tavola — Dine • Discover • Experience

Tavola is a phone-first web app for discovering Long Island restaurants and the deals they run: happy hours, burger nights, taco Tuesdays, brunch specials and more. It's built for someone who wants to go out to eat, doesn't know where, and wants a good deal.

**Live site:** https://tavola-li.vercel.app

## Features
- **Discover feed:** scroll real Babylon and Lindenhurst restaurants with their top deal on each card
- **Category filters and search:** Happy Hour, Deals, Brunch, Dinner, Date Night, Drinks, Live Music
- **Map:** every restaurant pinned on an interactive map, with a link to its page
- **Restaurant pages:** about, all current deals, address and one-tap Google Maps directions

## Tech
- React (Vite) with React Router for the three screens
- Leaflet + OpenStreetMap for the map (no API key needed)
- Data in a single JavaScript file (`src/data/restaurants.js`), planned to move to Supabase
- Deployed on Vercel

## How I built it
I'm a restaurant server and full-stack student at TripleTen. Tavola comes from my own industry: I know how many good deals never reach people. I built v1 with AI-assisted development (Claude): I defined the product, scope and screens, directed the build, reviewed and tested the code, researched the restaurant data, and deployed it.

## Data note
All restaurant info and deals are publicly advertised by the restaurants (OpenTable, restaurant sites, Toast pages). Deals change often, so the app tells users to confirm before they go. Map pins are approximate; directions use the full street address.

## Run it locally
```bash
npm install
npm run dev
```

## Roadmap
1. Move data to Supabase
2. More towns across Long Island
3. Restaurant accounts so owners can post their own deals
4. Tavola-exclusive vouchers
5. App Store version (React Native)
