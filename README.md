# Tharaa — Business Finance Platform
**Stack:** React 18 + Vite · Node.js + Express · Uber Design System

## Project structure
```
tharaa/
├── client/            # React frontend (Vite)
│   ├── src/
│   │   ├── components/   Navbar, Footer, PageHero, StatsBanner, CtaBand, Accordion
│   │   ├── pages/        Home, BusinessLoans, Grants, Equity, Savings, About, Register, Privacy
│   │   └── styles/       global.css (Uber design tokens — black/white/gold)
│   ├── index.html
│   └── vite.config.js    (proxies /api → localhost:5000)
│
└── server/            # Express backend
    └── server.js      API routes: /api/health, /api/contact, /api/register,
                                   /api/funding/calculate, /api/stats
```

## Getting started

### 1. Install dependencies
```bash
cd client && npm install
cd ../server && npm install
```

### 2. Run in development (two terminals)
```bash
# Terminal 1 — React dev server (port 3000)
cd client && npm run dev

# Terminal 2 — Express API (port 5000)
cd server && npm start
```

### 3. Build for production
```bash
cd client && npm run build   # outputs to server/public/
cd ../server && NODE_ENV=production npm start
```

## Design system
Inspired by Uber's Base Web design system:
- **Palette:** Black `#000000` · Gold `#C9A84C` · White `#FFFFFF`
- **Typography:** Plus Jakarta Sans, weights 400–900, tight letter-spacing
- **Components:** Rectangular buttons (4px radius), borderless cards with 1.5px borders
- **Motion:** 180ms ease transitions only

## API reference

| Method | Path | Description |
|--------|------|-------------|
| GET | /api/health | Health check |
| POST | /api/contact | Contact form (name, email, role, message) |
| POST | /api/register | New user registration |
| POST | /api/funding/calculate | Funding eligibility calculator |
| GET | /api/stats | Platform-wide stats |
