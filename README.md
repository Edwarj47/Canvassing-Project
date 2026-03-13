# COP

COP (Canvassing Officer Portal) is a local-first MVP for police canvassing workflows. This repository is structured as a monolithic Next.js app with Prisma, PostgreSQL/PostGIS, and a reusable design system prepared for role-based admin and officer experiences.

## Phase 0 status

Phase 0 establishes the scaffold and infrastructure:

- Next.js App Router structure with public, admin, and officer route groups
- Tailwind theme tokens and minimal global styles
- Reusable UI primitives and shared layout components
- Docker Compose for PostgreSQL with PostGIS
- Prisma bootstrap and placeholder seed entrypoint
- Demo-ready placeholder pages that preserve the target information architecture

## Getting started

1. Copy the environment file.
2. Install dependencies.
3. Start the database.
4. Generate Prisma client.
5. Run the app.

```bash
cp .env.example .env
npm install
docker compose up -d db
npx prisma generate
npm run dev
```

The application will be available at `http://localhost:3000`.

## Demo routes

- `/login`
- `/admin`
- `/admin/officers`
- `/admin/cases`
- `/admin/assignments`
- `/officer/dashboard`
- `/officer/cases/CASE-1042`

## Current architecture

```text
app/
  (public)/
  (admin)/
  (officer)/
components/
  ui/
  layout/
  features/
lib/
  auth/
  audit/
  config/
  db/
  maps/
  utils/
  validations/
prisma/
docker/
```

## Notes for the next phases

- Phase 1 will replace placeholder content with real Prisma models, CRUD handlers, and seed data.
- Phase 4 will wire live Azure Maps rendering and drawing tools into the `components/features/map` boundary.
- Phase 5 will replace demo session helpers with real local auth and middleware-based guards.

