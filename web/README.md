# Premium AI Market Research Platform

Full-stack Next.js 15 application for AI-powered market research and commercial due diligence. Built to match the Stitch design system (Manrope, primary `#1111d4`, rounded cards, Phosphor icons).

## Tech stack

- **Next.js 15** (App Router), **TypeScript**, **Tailwind CSS v3**
- **shadcn-style UI** (Button, Card, Input) — no Lucide; **Phosphor React** for icons
- **Prisma** + **PostgreSQL**
- **NextAuth** (auth), **React Query** (server state), **Zustand** (client state)
- **Recharts**, **Framer Motion**, **Zod**, **React Hook Form**

## Prerequisites

- **Node.js** 20.19+ or 22.12+ (required for Prisma). If `npm` uses an older Node, use **pnpm**.
- **PostgreSQL** running locally or a hosted URL.
- **pnpm** recommended: `npm install -g pnpm`

## Setup

1. **Clone and install (use pnpm for correct Node version):**
   ```bash
   cd web
   pnpm install
   ```

2. **Environment:**
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and set:
   - `DATABASE_URL` — PostgreSQL connection string (e.g. `postgresql://user:pass@localhost:5432/market_research`)
   - `NEXTAUTH_URL` — e.g. `http://localhost:3000`
   - `NEXTAUTH_SECRET` — random string (e.g. `openssl rand -base64 32`)

3. **Database:**
   ```bash
   pnpm db:push
   pnpm db:seed
   ```

4. **Run dev server:**
   ```bash
   pnpm dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Demo account (after seed)

- **Email:** `demo@premium-ai.com`  
- **Password:** `Demo123!`

Sign in at [/signin](http://localhost:3000/signin). New users can [sign up](/signup); all `/app` routes require authentication and redirect to sign-in when not logged in.

## Auth

- **Sign in:** `/signin` — Credentials (email + password). Session is JWT (30 days).
- **Sign up:** `/signup` — Creates user with hashed password; default role `analyst`.
- **Protected routes:** `/app/*` — Middleware redirects to `/signin?callbackUrl=/app` when unauthenticated.
- **Roles:** `admin`, `analyst`, `reviewer`, `client` (stored in DB and session; use `getSession()` and `hasMinimumRole()` in server code for role checks).

## Scripts

| Command        | Description                |
|----------------|----------------------------|
| `pnpm dev`     | Start dev server           |
| `pnpm build`   | Production build           |
| `pnpm start`   | Start production server     |
| `pnpm db:generate` | Generate Prisma client |
| `pnpm db:push` | Push schema to DB           |
| `pnpm db:seed` | Run seed (demo user + data) |
| `pnpm db:studio` | Open Prisma Studio       |
| `pnpm test`    | Run unit/component tests (Vitest, watch) |
| `pnpm test:run` | Run unit/component tests once |
| `pnpm test:coverage` | Run tests with coverage |
| `pnpm test:e2e` | Run E2E tests (Playwright) |
| `pnpm test:e2e:ui` | Run E2E tests with UI |

## Testing

- **Unit and component tests (Vitest)**  
  Run `pnpm test:run` (or `pnpm test` for watch). Tests live next to source (`*.test.ts`, `*.test.tsx`). They cover:
  - **Lib:** `cn()` util, `hasMinimumRole()`, `getActivityForWorkspace()`, source actions (create/update/delete with mocks).
  - **Components:** Button, Card, FindingReviewBadge, ReportStatusBadge.
  - **Server actions:** Source actions with mocked Prisma and auth.

  Environment uses **happy-dom**. If you add tests that need a full DOM, they will run in the same environment.

- **E2E tests (Playwright)**  
  Run `pnpm test:e2e`. First time: install browsers with `npx playwright install`.
  - **Marketing:** Home page, Services/Contact links, Sign in link.
  - **Auth:** Sign in form, redirect when unauthenticated, sign in with demo account.
  - **App (authenticated):** Navigation to Projects, Findings, Reports, Sources.

  E2E starts the dev server automatically unless `CI` is set. For auth and app tests, the database must be seeded (demo user `demo@premium-ai.com` / `Demo123!`).

## Folder structure

```
web/
├── prisma/
│   ├── schema.prisma   # Data models (User, Workspace, Project, Interview, etc.)
│   └── seed.ts         # Demo user + sample project/findings
├── src/
│   ├── app/            # App Router routes and layout
│   │   ├── layout.tsx   # Root layout (Manrope, Providers)
│   │   ├── page.tsx     # Marketing home placeholder
│   │   ├── providers.tsx # React Query + SessionProvider
│   │   └── globals.css
│   ├── components/
│   │   └── ui/          # Button, Card, Input (Stitch-aligned)
│   └── lib/
│       ├── prisma.ts    # Singleton Prisma client
│       └── utils.ts     # cn() for Tailwind
├── components.json      # shadcn-style config
├── tailwind.config.ts   # primary, background-light/dark, font-display
└── .env.example
```

## Design tokens (Stitch-aligned)

- **Primary:** `#1111d4`
- **Background light:** `#f6f6f8`
- **Background dark:** `#101022`
- **Font:** Manrope (400, 500, 700)
- **Cards:** `rounded-xl`, `border-slate-200`, `shadow-sm`
- **Icons:** Phosphor React only (no Lucide)

## What’s included vs mocked

- **Implemented:** Next.js 15 app, Tailwind + design tokens, Prisma schema, seed with demo user, React Query + SessionProvider, placeholder home and dashboard link, base UI components.
- **Mocked / not wired yet:** Auth (NextAuth routes and credentials flow), dashboard data, projects/interviews/reports CRUD, file upload, AI analysis. These will be added in later milestones.

## Milestones (planned)

1. ✅ Scaffold and design system  
2. ✅ Public marketing site (Home, Services, Team, Contact) — Stitch-aligned sections, CTAs, contact form, FAQ  
3. ✅ Authentication (sign in, sign up, protected /app, roles)  
4. ✅ Dashboard (overview cards, recent projects with tabs, report status chart, activity, AI insights)
5. ✅ Projects (list, create, edit, delete, objectives, status, team)  
6. ✅ Interviews (list, create, edit, delete, transcript upload/viewer, mock AI analysis)  
7. Findings → Reports → Sources  
8. Team and settings, polish, seed data
