# RasoiSync — Project State

## Overview
Smart Meal Planner & Pantry Recipe Finder for hostellers and busy professionals, deployed as a single-project Vercel app (`src/` React + Vite frontend and `api/` Node.js serverless functions with PostgreSQL).

## Architecture
- **Frontend (`src/`)**: React 19, Vite 6, Tailwind CSS, `react-router-dom`, `lucide-react`, `framer-motion`, `recharts`, `three`.
  - `src/pages/Home.jsx` (`/`): Editorial hero with `Hero3DScene` (Three.js wireframe icosahedron, orbiting rings, floating particles), 4-Mode Meal Showcase Slider (`cubic-bezier(0.65, 0, 0.35, 1)` right-to-left wipe, sliding underline tabs, arrows, autoplay, keyboard/touch swipe), and live KPI strip.
  - `src/pages/Workspace.jsx` (`/workspace`): Multi-select pantry ingredient picker, "Select Hostel Staples" preset, custom ingredient input, **Invent Zero-Waste Meal with AI** (`POST /api/items?action=ai-chef`), cook time/diet filters, real-time Matched vs. Missing recipe ranking, and 1-click Weekly Plan + Shopping List actions.
  - `src/pages/Recipes.jsx` (`/recipes`): Searchable 16-recipe catalog grouped by culinary mode.
  - `src/pages/Analytics.jsx` (`/analytics`): Mon–Sun Weekly Meal Planner (`Mark Cooked`, `Delete`), deduplicated Missing Grocery Shopping List (`Bought` toggle, `Clear Bought`), and Recharts Bar & Donut charts.
  - `src/components/ToastContainer.jsx`: Framer Motion toast notifications for save, AI generate, update, and delete actions.
- **Backend (`api/` & `vite.config.js`)**:
  - `vite.config.js`: Custom Vite dev middleware loading `dotenv/config` and executing `/api/items` via `server.ssrLoadModule('/api/items.js')` with JSON body parsing and `res.status(code).json(data)`.
  - `api/db.js`: `pg.Pool` (`ssl: { rejectUnauthorized: false }`) with `ensureSchema()` creating `meal_plans` and `shopping_list` tables (`CREATE TABLE IF NOT EXISTS`, zero seeded rows).
  - `api/items.js`: Parameterized `GET`, `POST` (including `action=ai-chef` using Groq `llama-3.3-70b-versatile` with local fallback), `PATCH`, and `DELETE` handler with `try/catch` and `400`/`404`/`500` JSON responses.
- **Config**:
  - `vercel.json`: SPA rewrites for all non-`/api/*` routes to `/index.html`.
  - `.env.example` & `.gitignore`: `DATABASE_URL` loaded via `process.env`.
