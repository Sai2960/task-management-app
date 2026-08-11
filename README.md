# TaskBoard — Task Management System

A full-stack task management app built for the Full Stack Developer (Fresher) technical assessment.

- **Frontend:** Next.js 14 (App Router) + TypeScript + Tailwind CSS
- **Backend:** NestJS + TypeScript
- **Database:** SQLite (via TypeORM) — zero setup, file-based, easy to swap for Postgres/Mongo later
- **Auth:** Guest login (no signup) issuing a JWT that scopes each guest's own tasks

## 🔗 Live URLs

- **Frontend (Vercel):** https://task-management-app-git-main-sals-projects-daab7a9a.vercel.app
- **Backend API (Render):** https://task-management-app-rftc.onrender.com/api

> **Note:** the backend is on Render's free tier and will spin down after inactivity — the
> first request after idle time can take up to ~50 seconds to respond while it wakes up.
> Please allow for this delay before assuming the API is down.

## ⚠️ Design fidelity notes / documented deviations

The app is rebuilt to match the structure of the Figma reference (sidebar nav, Board + List
views, task detail page with labels/subtasks/comments, light/dark + 6 accent-color theming,
Profile/Settings page). Since I don't have the exact Figma color/spacing/typography values
(pixel-level tokens), the following are **approximations based on the reference screenshots**,
not exact extractions:

1. **Exact hex values, font family, and spacing scale** — I used a reasonable neutral
   dark/light palette and Tailwind's default spacing. Pull the real values via Figma's
   Inspect panel and update `frontend/tailwind.config.ts` / `frontend/app/globals.css`.
2. **Icons** — currently text/emoji placeholders (☰, ▦, priority bars). Export the real
   icons from Figma as SVG and swap them into `Sidebar.tsx`, `PriorityBadge.tsx`, etc.
3. **"Login with Google"** — present visually to match the design, but not functionally
   wired up (shows a message directing to guest login). Implementing real Google OAuth
   was out of scope for this assessment's backend-agnostic guest-auth requirement.
4. **Projects page** — present in the sidebar nav for visual parity with the design, but is
   a placeholder (no backend-backed CRUD). The assignment's stated scope is the *Task*
   management system; Projects appeared in the reference as part of its template but isn't
   part of the graded feature set.
5. **Date-range fields, Reporter/Team fields, Resources/attachments** seen in the reference's
   task-detail panel are simplified or omitted — the implemented Details panel covers Status,
   Priority, Assignee, and Due Date, which cover the core task-tracking need.

Everything else — auth, CRUD, drag-and-drop, labels, subtasks, comments, Board/List views,
theme persistence — is fully functional.

## Project structure

```
task-management-app/
├── backend/                      NestJS API
│   └── src/
│       ├── auth/                 Guest login + JWT issuing
│       ├── tasks/                Task CRUD (entity, dto, service, controller)
│       │   └── entities/task.entity.ts   status, priority, labels, subtasks, comments
│       └── common/guards/        JwtAuthGuard — protects /tasks routes
└── frontend/                     Next.js app (App Router)
    └── app/
        ├── login/                Guest login screen
        ├── (app)/                Auth-gated route group (adds the Sidebar shell)
        │   ├── layout.tsx        Client-side auth guard + Sidebar
        │   ├── board/page.tsx    Board/List toggle, search, Fields (column visibility)
        │   ├── board/[id]/page.tsx   Task detail — labels, subtasks, comments, details panel
        │   ├── projects/page.tsx     Placeholder (see deviations above)
        │   └── settings/page.tsx     Profile + Theme + Color Mode + Leave Workspace
        ├── components/           Sidebar, TaskCard, TaskColumn, TaskListView, TaskModal,
        │                         PriorityBadge, LabelChip — all reusable, prop-driven
        └── lib/
            ├── api.ts            Typed fetch client
            ├── constants.ts      Status/priority metadata, labels, accent colors
            └── theme-context.tsx Light/dark mode + 6 accent colors, persisted
```

## Running locally

### 1. Backend

```bash
cd backend
cp .env.example .env
npm install
npm run start:dev
```

Runs on `http://localhost:3001/api`. SQLite file (`db.sqlite`) is created automatically on
first run — no database setup needed.

### 2. Frontend

```bash
cd frontend
cp .env.local.example .env.local
npm install
npm run dev
```

Runs on `http://localhost:3000`. Open it, click **Continue as Guest**, and you're on the board.

## Features implemented

- **Guest login** — one click, no password, issues a JWT stored in `localStorage`.
- **Sidebar navigation** — workspace/avatar menu with Change Theme, Color Mode, Settings, and
  Log out; Tasks and Projects nav links.
- **Board view** — 4 columns (To Do, Doing, Completed, On Hold), drag-and-drop between them.
- **List view** — tasks grouped by status in a table, with a **Fields** dropdown to toggle
  Priority/Members/Due Date columns on or off.
- **Task detail page** — click any task to open a full page: editable title/description,
  labels (add/remove from a picker), a subtasks checklist, a comments feed, and a Details
  side panel (Status, Priority, Assignee, Due Date).
- **Labels, subtasks, comments** — stored per-task; subtasks can be checked off, comments are
  timestamped and attributed to the guest's name.
- **Validation** — `class-validator` DTOs on the backend (title required, length limits, enum
  checks for status/priority); the frontend also blocks empty-title submits.
- **Per-user data scoping** — every task is tied to the guest's `userId`; `JwtAuthGuard` rejects
  requests without a valid token, and the service layer filters all queries by the authenticated
  user's id so guests never see each other's tasks.
- **Theme system** — light/dark mode **plus 6 accent colors** (Amber, Blue, Pink, Rose,
  Emerald, Black), both persisted in `localStorage` and re-applied on refresh
  (`lib/theme-context.tsx`). Accent color drives buttons, active nav state, and avatars via a
  single CSS variable (`--accent`), so switching colors needs no per-component changes.
- **Profile/Settings page** — name/title fields (persisted to `localStorage`), theme + color
  mode pickers (duplicated from the sidebar menu for direct access), and a "Leave Workspace"
  (logout) action.
- **Responsive layout** — sidebar and board/list views adapt from mobile to desktop.
- **Reusable components** — `Sidebar`, `TaskCard`, `TaskColumn`, `TaskListView`, `TaskModal`,
  `PriorityBadge`, `LabelChip` are all presentation-focused, prop-driven components.

## Architecture notes / decisions

- **SQLite over Postgres/Mongo:** picked for zero setup friction during review — no external
  DB to provision. `TypeOrmModule` config is isolated in `app.module.ts`, so swapping to
  Postgres is a one-line `type` change plus connection env vars.
- **Guest-only auth, no passwords:** matches the "Guest Login" requirement; JWT keeps things
  stateless so any backend instance can validate a request without a shared session store.
- **Optimistic UI updates** on drag/delete in `board/page.tsx`, with rollback on API failure,
  so the board feels responsive.
- **Global `ValidationPipe`** with `whitelist: true` strips any unexpected fields from request
  bodies — basic defense against malformed input.

## Deployment

- **Frontend:** deployed to Vercel. `NEXT_PUBLIC_API_URL` is set to the Render backend URL
  above.
- **Backend:** deployed to Render (free tier). `JWT_SECRET` and `FRONTEND_URL` (for CORS) are
  set as environment variables. SQLite works for this deployment, but Render's free tier
  filesystem is ephemeral — for a persistent production deployment, switch to a managed
  Postgres and update `TypeOrmModule.forRoot` accordingly (swap `type: 'sqlite'` →
  `type: 'postgres'` with a connection string).

## What I'd do with more time

- Pull real design tokens from Figma and pixel-match spacing/typography/icons.
- Add drag animations and a toast/notification system for save/delete feedback.
- Add pagination or virtualization if task lists grow large.
- Add unit tests for `TasksService` and an e2e test for the guest-login → create-task flow.
- Move off Render's free tier (or add a keep-alive ping) to remove the cold-start delay.
