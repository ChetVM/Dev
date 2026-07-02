# Pramanik Logistics — PRD

## Problem Statement
Build a premium, modern, enterprise-grade website for Pramanik Logistics (Chandrapur, MH), an Indian transport aggregator serving PAN India. Look & feel should match DHL / FedEx / Blue Dart / Delhivery / DP World quality — NOT AI-generated.

## Stack
React (CRA) + Tailwind + Framer Motion + shadcn/ui + Sonner · FastAPI + MongoDB + Resend (email).

## Architecture (implemented)
- **Backend** `/app/backend/server.py`
  - `GET /api/health`
  - `POST /api/quotes` (persists + optionally emails admin via Resend when RESEND_API_KEY set — currently empty, gracefully skipped)
  - `GET /api/quotes` (admin list)
  - `POST /api/contact`, plus legacy `/api/status`
- **Frontend** single-page `/app/frontend/src/pages/Home.jsx` composing 13 sections in `/app/frontend/src/components/*`.

## What's Implemented (Feb–Jun 2026)
- Full public marketing site with premium enterprise design (Navy #0B1F3A + Orange #F58220 accent + white).
- New "PL" monogram logo (SVG) with subtle highway dashes.
- Hero, About (split with floating stats), Services (9), Fleet (10 trucks), Why Choose Us (7), Industries (8 image tiles), 4-step Process, Quote form (validated + toast), 8 testimonials slider, 10-question FAQ accordion, Contact + Google Map, dark navy Footer.
- Sonner toaster, animated stat counters, subtle fade-in-on-scroll.
- Central content in `/app/frontend/src/data/content.js`.
- Design refresh (Iteration 2): Corporate B2B look matching DHL/FedEx/Blue Dart inspiration.

## Prioritized Backlog
- **P0**: Set RESEND_API_KEY + verify admin email domain to enable email notifications.
- **P1**: Admin dashboard to view/manage quote submissions & status.
- **P1**: WhatsApp click-to-chat integration and floating widget.
- **P2**: Customer portal (order history + live tracking).
- **P2**: GPS tracking integration for in-transit shipments.
- **P2**: SEO — sitemap, meta tags per section, structured data (LocalBusiness).
- **P2**: Multi-language (English + Hindi + Marathi).

## Env
- `/app/backend/.env`: MONGO_URL, DB_NAME, CORS_ORIGINS, RESEND_API_KEY (empty), SENDER_EMAIL, ADMIN_EMAIL.
- `/app/frontend/.env`: REACT_APP_BACKEND_URL.
