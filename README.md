<div align="center">

# 🏆 Virtual Fantasy Sports (VFS)

**A full-stack fantasy sports platform for building teams, joining contests, and competing in virtual sports leagues.**

[![PHP](https://img.shields.io/badge/PHP-7.1%2B-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![Laravel](https://img.shields.io/badge/Laravel-5.8-FF2D20?logo=laravel&logoColor=white)](https://laravel.com/)
[![Angular](https://img.shields.io/badge/Angular-11-DD0031?logo=angular&logoColor=white)](https://angular.io/)
[![MongoDB](https://img.shields.io/badge/MongoDB-4.x-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

</div>

---

## 📖 Table of Contents

- [Project Overview](#-project-overview)
- [Architecture](#-architecture)
- [Folder Structure](#-folder-structure)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Getting Started](#-getting-started)
  - [Database Setup](#1-database-setup)
  - [API Setup (vfs\_api)](#2-api-setup-vfs_api)
  - [Admin Panel Setup (vfs\_admin-panel)](#3-admin-panel-setup-vfs_admin-panel)
  - [Frontend Setup (VFS-Angular)](#4-frontend-setup-vfs-angular)
- [Key Features](#-key-features)
- [API Overview](#-api-overview)
- [Contributing](#-contributing)

---

## 🌐 Project Overview

**Virtual Fantasy Sports (VFS)** is a production-ready platform where users can:

- 📝 **Register and manage** their profile
- 🗓️ **Browse upcoming** sports matches
- 🧩 **Create fantasy teams** by selecting real players
- 🏅 **Join public or private contests** with entry fees
- 📊 **Track live scores**, leaderboards, and prize distributions
- 💳 **Deposit and withdraw funds** via multiple payment gateways

**Administrators** can manage users, matches, players, contests, transactions, and platform settings through a dedicated admin panel.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────┐
│                   VFS-Angular                        │
│             (Angular 11 Frontend)                    │
│  User registration, team creation, contest joining  │
└──────────────────────┬──────────────────────────────┘
                       │ HTTP / REST API
┌──────────────────────▼──────────────────────────────┐
│                    vfs_api                           │
│            (Laravel 5.8 REST API)                   │
│    JWT Auth · MongoDB · Payment Gateways · WebSocket│
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│              vfs_admin-panel                         │
│          (Laravel 5.8 Admin Panel)                  │
│  User/Match/Contest/Transaction management          │
└──────────────────────┬──────────────────────────────┘
                       │
┌──────────────────────▼──────────────────────────────┐
│                   Database                           │
│                  (MongoDB)                           │
└─────────────────────────────────────────────────────┘
```

---

## 📁 Folder Structure

```
VFS-Code/
├── Database/               # MongoDB database backup (.gz)
├── VFS-Angular/            # Angular 11 frontend application
├── vfs_admin-panel/        # Laravel 5.8 admin panel
└── vfs_api/                # Laravel 5.8 REST API backend
```

| Directory | Description |
|---|---|
| `Database/` | MongoDB backup (`.gz`) taken on the last snapshot date. Restore this to seed your local database. |
| `VFS-Angular/` | Angular 11 frontend for end users. Handles user registration, login, team creation, contest participation, wallet management, and more. |
| `vfs_admin-panel/` | Laravel 5.8 admin panel for platform administrators. Provides management of users, matches, players, contests, news, CMS pages, bonuses, withdrawals, and platform settings. |
| `vfs_api/` | Laravel 5.8 REST API that serves the Angular frontend. Handles authentication (JWT), team and contest logic, payment gateway integrations, and real-time features via WebSockets. |

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | Angular 11, Bootstrap 4, RxJS |
| **API Backend** | Laravel 5.8 (PHP 7.1+) |
| **Admin Panel** | Laravel 5.8 (PHP 7.1+) |
| **Database** | MongoDB |
| **Authentication** | JWT (`tymon/jwt-auth`) |
| **Payments** | Cashfree, Razorpay, PayPal, Korapay |
| **Real-time** | Ratchet WebSockets |

---

## ✅ Prerequisites

Ensure the following tools are installed before getting started:

- **PHP** >= 7.1
- **Composer** (PHP dependency manager)
- **Node.js** >= 12.x and **npm**
- **Angular CLI** ~11.2.x — `npm install -g @angular/cli@11`
- **MongoDB** (local instance or cloud, e.g. MongoDB Atlas)

---

## 🚀 Getting Started

### 1. Database Setup

1. Install and start MongoDB on your local machine (or use a cloud instance).
2. Restore the database from the backup:

```bash
gunzip -c Database/vfs_dump_2022-09-23_01_31PM.gz | mongorestore --archive
```

> **Note:** Record the connection string — you will need it when configuring the API and admin panel `.env` files.

---

### 2. API Setup (`vfs_api`)

> See [`vfs_api/readme.md`](vfs_api/readme.md) for full details.

```bash
cd vfs_api

# Copy environment configuration
cp .env.example .env

# Install PHP dependencies
composer install

# Generate application key
php artisan key:generate

# Generate JWT secret
php artisan jwt:secret
```

Update `.env` with your MongoDB connection string and other required settings:

```dotenv
DB_CONNECTION=mongodb
DB_HOST=127.0.0.1
DB_PORT=27017
DB_DATABASE=vfs
```

Start the development server:

```bash
php artisan serve
# API available at http://localhost:8000
```

---

### 3. Admin Panel Setup (`vfs_admin-panel`)

> See [`vfs_admin-panel/readme.md`](vfs_admin-panel/readme.md) for full details.

```bash
cd vfs_admin-panel

# Copy environment configuration
cp .env.example .env

# Install PHP dependencies
composer install

# Generate application key
php artisan key:generate
```

Update `.env` with your MongoDB connection string:

```dotenv
DB_CONNECTION=mongodb
DB_HOST=127.0.0.1
DB_PORT=27017
DB_DATABASE=vfs
```

Start the development server:

```bash
php artisan serve --port=8001
# Admin panel available at http://localhost:8001/admin/dashboard
```

---

### 4. Frontend Setup (`VFS-Angular`)

> See [`VFS-Angular/README.md`](VFS-Angular/README.md) for full details.

```bash
cd VFS-Angular

# Install Node.js dependencies
npm install

# Start development server
npm start
# App available at http://localhost:4200
```

To point the Angular app at your local API, update the API base URL in the environment files:

- `src/environments/environment.ts` (development)
- `src/environments/environment.prod.ts` (production)

---

## ✨ Key Features

### 👤 User Features

| Feature | Description |
|---|---|
| **Authentication** | Register, login, email verification, forgot/reset password |
| **Team Creation** | Build fantasy teams by picking players for upcoming matches |
| **Contest System** | Join public contests or create/invite to private contests |
| **Live Scoring** | Track match scores and player points in real time |
| **Wallet** | Deposit funds (Cashfree, Razorpay, PayPal, Korapay), withdraw winnings |
| **Leaderboards** | View rankings and prize breakdowns |
| **News & FAQs** | Stay updated with platform news and help articles |
| **Support** | Raise and track support tickets with in-app chat |

### 🔧 Admin Features

| Feature | Description |
|---|---|
| **Dashboard** | Platform-wide stats and overview |
| **User Management** | View, edit, activate/deactivate users; export to Excel |
| **Match Management** | Create and manage matches and player rosters |
| **Contest Management** | Create, edit, and monitor contests and categories |
| **Transaction Management** | View deposit/withdrawal history and process requests |
| **CMS Pages** | Manage Terms & Conditions, Privacy Policy, About Us, Help, FAQs |
| **Bonus System** | Configure referral and join bonuses |
| **Notifications** | Send push notifications and bulk messages to users |
| **Settings** | Platform-wide configuration including payment gateway credentials |

---

## 📡 API Overview

The API is prefixed with `/api` and uses **JWT Bearer token authentication** for protected routes.

> All protected endpoints require the header:
> ```
> Authorization: Bearer <jwt_token>
> ```

### 🔐 Authentication

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/register` | Register a new user |
| `POST` | `/api/newlogin` | Login and receive JWT token |
| `POST` | `/api/logout` | Logout (invalidate token) |
| `POST` | `/api/forgotpassword_submit` | Request password reset |
| `POST` | `/api/resetpassword_submit` | Submit new password |
| `POST` | `/api/email_verify` | Verify email address |

### ⚽ Matches & Fantasy

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/allmatch` | List all available matches |
| `POST` | `/api/createTeam` | Build a new fantasy team |
| `POST` | `/api/saveteam` | Save a created team |
| `POST` | `/api/editTeam` | Edit an existing team |
| `POST` | `/api/allcontest` | List contests for a match |
| `POST` | `/api/joincontest` | Join a public contest |
| `POST` | `/api/createcontest` | Create a private contest |
| `POST` | `/api/join_private_contest` | Join a private contest via code |

### 💰 Wallet & Payments

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/get_user_transaction` | View transaction history |
| `POST` | `/api/Withdraw_update` | Submit a withdrawal request |
| `GET` | `/api/deposit/{orderId}/capture` | Capture a PayPal payment |

### 👤 User Profile

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/user_data` | Get current user profile |
| `POST` | `/api/profile_info_submit` | Update profile information |
| `POST` | `/api/profile_image_upload` | Upload profile picture |
| `POST` | `/api/changepassword` | Change account password |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch: `git checkout -b feature/your-feature-name`
3. **Commit** your changes: `git commit -m 'feat: add your feature'`
4. **Push** to your branch: `git push origin feature/your-feature-name`
5. **Open** a Pull Request

Please make sure your code follows the existing style conventions and that all tests pass before submitting a PR.

---

<div align="center">

Made with ❤️ by the VFS Team

</div>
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
