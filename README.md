# VFSturbo ✈️

**VFSturbo** — Your Virtual Flight Simulation Companion Dashboard

A production-ready web application for virtual aviation enthusiasts. Track your flights, plan routes, explore aircraft specifications, and check weather conditions for airports worldwide — all in one sleek, dark-themed dashboard.

---

## ✨ Features

- 🗂 **Flight Dashboard** — Overview of your flying stats: total flights, hours, distance, ratings and highlights
- 📒 **Flight Logbook** — Log, search and manage every flight with full details (aircraft, callsign, route, duration, altitude, rating, notes)
- 🗺 **Route Planner** — Save and manage your favourite flight routes with waypoints and distances
- ✈️ **Aircraft Encyclopedia** — Browse 12+ aircraft from GA to ultra-long-haul with specs (speed, altitude, range)
- 🌤 **Weather Viewer** — METAR data and flight categories (VFR/MVFR/IFR/LIFR) for popular virtual airports
- ⚙️ **Settings** — Manage your pilot profile, units, and export/import your logbook data

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Start Development Server
```bash
npm run dev
```

Visit `http://localhost:5173` to start flying! ✈️

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## 🛠 Tech Stack

- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS v4 (via `@tailwindcss/vite`)
- **Routing**: React Router DOM v7
- **Icons**: Lucide React
- **Storage**: Browser `localStorage` (no backend required)

## 📁 Project Structure

```
src/
├── components/       # Reusable UI components (Sidebar, Card, StatCard, PageHeader)
├── data/             # Static datasets (aircraft database)
├── hooks/            # Custom React hooks
├── lib/              # Utilities (storage, helpers)
├── pages/            # Route pages (Dashboard, Logbook, RoutePlanner, Aircraft, Weather, Settings)
└── types/            # TypeScript type definitions
```

## 💾 Data Storage

All your flight logs and routes are stored locally in your browser's `localStorage`. No account or backend needed.

Use **Settings → Export Backup** to save a `.json` file of your data, and **Import Backup** to restore it on another device.

## 🌐 Deployment

The app is a static SPA — deploy to any static host:

- **Vercel**: `vercel deploy`
- **Netlify**: drag & drop `dist/` folder
- **GitHub Pages**: push `dist/` to `gh-pages` branch

## 📄 License

MIT © 2026 flencrypto
