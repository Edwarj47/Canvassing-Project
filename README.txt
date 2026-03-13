from pathlib import Path

content = """# COP (Canvassing Officer Portal) — MVP Build Scope

## Project goal

Build an MVP web application called **COP (Canvassing Officer Portal)** for police canvassing workflows.

### Primary goal
Deliver a **local-first MVP** suitable for a **client demo by Sunday**.

---

## Recommended tech stack

- **Next.js** (latest, App Router)
- **TypeScript**
- **Tailwind CSS**
- **Prisma ORM**
- **PostgreSQL with PostGIS** via Docker Compose
- **Azure Maps Web SDK** for:
  - map display
  - address search
  - geocoding
  - drawing tools

---

## MVP architecture

- Single **monolithic Next.js app** for MVP
- API routes / route handlers inside Next.js
- Local session-based auth for MVP
- Role-based route protection
- Audit logging hooks
- Clean code structure prepared for future **Microsoft Entra** integration

### MVP priority
Prioritize a **clean, consistent, demo-ready UI** and **reliable end-to-end workflows** over advanced abstraction or overengineering.

---

## Core workflows

### 1. Admin portal
- Create officer accounts
- Assign roles
- Create cases
- Assign officers to cases

### 2. Officer portal
- Log in
- View assigned cases
- Search by case number or address
- Open case map
- Draw/edit canvass polygons
- Add cone/pin markers
- Add notes to addresses and markers
- Mark statuses such as:
  - contacted
  - no answer
  - refused
  - lead
  - camera present

---

## Data model

- users
- cases
- case_assignments
- canvass_areas
- addresses
- map_items
- notes
- audit_logs

### Implementation note for geometry
For MVP speed:
- geometry can be stored as **GeoJSON in JSON fields**
- structure code so geometry can later move to **PostGIS columns**

---

## Frontend architecture and styling conventions

### Styling system
- Use **Tailwind CSS** as the primary styling system
- Keep `app/globals.css` **minimal**
- Limit `globals.css` to:
  - Tailwind imports
  - CSS variables
  - base element styles
- Do **not** place large page-specific or component-specific styles in `globals.css`

### Theme system
Centralize theme tokens in `tailwind.config.ts`, including:
- colors
- border radius
- shadows
- spacing intent
- status colors

### Reusable UI structure
Create a reusable UI layer under `components/ui` for:
- Button
- Input
- Select
- Textarea
- Badge
- Card
- Table
- Dialog
- Tabs
- Sheet / Drawer

### Shared layout structure
Create shared layout components under `components/layout` for:
- AppShell
- SidebarNav
- TopHeader
- PageHeader
- ContentContainer

### Feature-based components
Create feature-scoped components under:
- `components/features/admin`
- `components/features/officer`
- `components/features/map`

### Utility patterns
- Use a `cn()` utility for className composition
- Prefer **class-variance-authority (CVA)** for reusable variants such as:
  - button styles
  - status badges
  - panels
  - pills

### Route layout strategy
Use **Next.js App Router route groups and nested layouts** to separate:
- public
- admin
- officer

experiences cleanly.

---

## Design system expectations

- Professional law-enforcement-adjacent SaaS feel
- Clean, modern, low-noise interface
- Desktop-first
- Tablet-friendly
- Strong visual hierarchy
- Neutral light surfaces with dark text by default
- Consistent card, table, badge, and panel patterns across the app
- Use semantic status styling for:
  - contacted
  - no answer
  - refused
  - lead
  - camera present
- Avoid hardcoding random hex values throughout components
- Use theme tokens instead

---

## Suggested folder structure

```text
app/
  (public)/
    login/
      page.tsx
    layout.tsx

  (admin)/
    admin/
      officers/
      cases/
      assignments/
    layout.tsx

  (officer)/
    officer/
      dashboard/
      cases/[id]/
    layout.tsx

  api/

components/
  ui/
    button.tsx
    input.tsx
    badge.tsx
    card.tsx
    table.tsx
    dialog.tsx

  layout/
    app-shell.tsx
    sidebar-nav.tsx
    top-header.tsx
    page-header.tsx
    content-container.tsx

  features/
    admin/
    officer/
    map/

lib/
  utils/
    cn.ts
  auth/
  db/
  audit/
  maps/
  validations/

prisma/
  schema.prisma
  seed.ts

docker/
docker-compose.yml
README.md
.env.example
