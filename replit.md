# MyFixY - Software Solutions Platform

## Overview

Full-stack web application for MyFixY Software Solutions. Visitors can browse services, book projects, and contact the team. Only admins can log in to the dashboard.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **Frontend**: React + Vite + TypeScript + Tailwind CSS + Framer Motion
- **Routing**: Wouter
- **Forms**: React Hook Form + Zod
- **Charts**: Recharts (admin analytics)
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **Authentication**: JWT (httpOnly cookie, admin-only)
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Structure

```text
artifacts-monorepo/
├── artifacts/
│   ├── api-server/         # Express API server (all routes)
│   └── myfixy/             # React frontend (public + admin)
├── lib/
│   ├── api-spec/           # OpenAPI spec + Orval codegen config
│   ├── api-client-react/   # Generated React Query hooks
│   ├── api-zod/            # Generated Zod schemas from OpenAPI
│   └── db/                 # Drizzle ORM schema + DB connection
├── scripts/
│   └── src/seed.ts         # Database seeding script
└── pnpm-workspace.yaml
```

## Public Pages

- `/` — Homepage with Hero, Services, How We Work, Products, Testimonials, CTA, Footer
- `/services` — Services grid (13 services)
- `/services/:slug` — Service detail with technologies, timeline, deliverables
- `/products` — Products showcase (Stack, Flowstate, Groundwork)
- `/about` — Company story, mission, values
- `/contact` — Contact form (POST /api/contact)
- `/book-service` — Booking form (POST /api/bookings)

## Admin Pages

All under `/admin` — protected by JWT authentication (httpOnly cookie)

- `/admin/login` — Login page
- `/admin` — Dashboard with stats and recent activity
- `/admin/bookings` — Manage bookings, update status
- `/admin/messages` — View contact messages
- `/admin/services` — CRUD services
- `/admin/products` — CRUD products
- `/admin/analytics` — Charts and analytics data
- `/admin/logs` — System logs

## Default Admin Credentials

- **Email**: admin@myfixy.com
- **Password**: admin123

**Change these in production!**

## Database Schema

- `admins` — Admin accounts with hashed passwords
- `services` — 13 service offerings
- `products` — 3 internal products (Stack, Flowstate, Groundwork)
- `bookings` — Project booking requests from visitors
- `messages` — Contact form messages
- `analytics_events` — Page views and event tracking
- `system_logs` — Server-side logging

## API Routes

### Public
- `GET /api/healthz`
- `GET /api/services`
- `GET /api/services/:slug`
- `GET /api/products`
- `POST /api/bookings`
- `POST /api/contact`
- `POST /api/analytics/track`

### Admin (JWT-protected)
- `POST /api/admin/login`
- `POST /api/admin/logout`
- `GET /api/admin/me`
- `GET /api/admin/bookings`
- `PATCH /api/admin/bookings/:id`
- `GET /api/admin/messages`
- `GET /api/admin/services`
- `POST /api/admin/services`
- `PATCH /api/admin/services/:id`
- `DELETE /api/admin/services/:id`
- `GET /api/admin/products`
- `POST /api/admin/products`
- `PATCH /api/admin/products/:id`
- `DELETE /api/admin/products/:id`
- `GET /api/admin/analytics`
- `GET /api/admin/logs`

## Development

```bash
# Install deps
pnpm install

# Push DB schema
pnpm --filter @workspace/db run push

# Seed database
pnpm --filter @workspace/scripts run seed

# Start all services
pnpm --filter @workspace/api-server run dev
pnpm --filter @workspace/myfixy run dev

# Regenerate API client after spec changes
pnpm --filter @workspace/api-spec run codegen
```

## Key Files

- `lib/api-spec/openapi.yaml` — API contract (source of truth)
- `lib/db/src/schema/` — Drizzle table definitions
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/myfixy/src/pages/` — Frontend pages
- `artifacts/myfixy/src/components/` — Shared components
- `artifacts/api-server/src/lib/jwt.ts` — JWT sign/verify
- `artifacts/api-server/src/lib/logger.ts` — DB-backed logging
- `artifacts/api-server/src/middlewares/adminAuth.ts` — JWT middleware
- `scripts/src/seed.ts` — Database seeder
