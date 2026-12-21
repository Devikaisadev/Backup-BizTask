# BizTask — Business & Project Management Platform (BizLeap)

**BizTask** is a centralized business and project management platform developed under **BizLeap**. It brings people, projects, tasks, and clients together through a public landing page (`/`), an authentication flow (`/login`), and five role-based portals: **Super Admin**, **Admin**, **Team Lead**, **Employee**, and **Client**.

---

## Repository Structure

```text
BizTask/
├── .gitignore
├── README.md
├── frontend/
│   └── biztask/                  # React + Vite + Tailwind CSS frontend application
│       ├── index.html
│       ├── package.json
│       ├── vite.config.js
│       ├── public/
│       │   ├── assets/
│       │   │   └── biztask-logo.png
│       │   ├── biztask-logo.png
│       │   └── favicon.svg
│       └── src/
│           ├── App.jsx           # Routing, portal guard, and shared state
│           ├── index.css         # Tailwind CSS v4 tokens, Plus Jakarta Sans & base styles
│           ├── main.jsx
│           ├── components/       # Layout (DashboardLayout, Sidebar, Header) & module UI
│           ├── config/           # navigation.js & dev-only mockSession.js
│           ├── data/             # biztaskData.js (landing) & portal datasets
│           ├── pages/
│           │   ├── LandingPage.jsx
│           │   ├── LoginPage.jsx
│           │   ├── landing/      # Navbar, Hero, hero/* cards, DashboardPreview, HowItWorks, RolesCarousel, FaqSection, Footer
│           │   └── *Page.jsx / *Dashboard.jsx
│           ├── services/         # authService.js (backend auth integration)
│           └── styles/           # login.css
└── backend/                      # Express 5 + PostgreSQL + Prisma 8 backend API
    ├── .env.example
    ├── package.json
    ├── prisma.config.ts
    ├── migrations/
    └── src/
        ├── server.js             # Express entry point (default port 5000)
        ├── controllers/          # authController.js
        ├── middleware/           # authMiddleware.js (JWT verification)
        ├── routes/               # authRoutes.js
        ├── prisma/               # contract.prisma & db clients
        └── script/               # checkDatabase.js & createSuperAdmin.js
```

---

## Tech Stack

### Frontend (`frontend/biztask/`)
- **Core**: React 19, Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`), **Plus Jakarta Sans** typography
- **Motion & Smooth Scrolling**: Framer Motion, Lenis
- **Icons**: Lucide React, Font Awesome (`@fortawesome/react-fontawesome`)
- **Linting**: Oxlint

### Backend (`backend/`)
- **Runtime & Framework**: Node.js (ES Modules), Express 5
- **Database & ORM**: PostgreSQL (`>= 15`), `pg`, Prisma 8 (`@prisma/orm-*`)
- **Auth & Security**: `jsonwebtoken`, `bcryptjs`, `express-rate-limit`, `cors`, `dotenv`

---

## Getting Started

### 1. Frontend Setup

```bash
cd frontend/biztask
npm install
npm run dev
```

Available frontend scripts:

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite development server (enables dev-only mock auth) |
| `npm run build` | Create a production build in `frontend/biztask/dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run lint` | Lint source files with Oxlint |

### 2. Backend Setup

```bash
cd backend
npm install
```

Copy `backend/.env.example` to `backend/.env` and configure the environment variables:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/mydb"
JWT_SECRET="your-secure-jwt-secret"
JWT_EXPIRES_IN="1d"
PORT=5000
```

Emit the Prisma contract (when updating schema/contract) and start the server:

```bash
npm run contract:emit
node src/server.js
```

Utility scripts inside `backend/src/script/`:
- `node src/script/checkDatabase.js` — verify PostgreSQL connectivity
- `node src/script/createSuperAdmin.js` — seed/create a Super Admin account

---

## Application Overview

### Landing Page (`/`)
Built with Tailwind CSS v4, **Lenis** smooth scrolling, and **Framer Motion**:
- **Navbar (`Navbar.jsx`)**: Floating translucent pill navigation (`Home`, `How It Works`, `Solutions`, `Features`, `Contact`) with the `BizTask` logo and a **Login to BizTask** button redirecting directly to `/login`.
- **Hero (`Hero.jsx`)**: Left-aligned copy and CTAs paired with an asymmetric right-column composition of three reusable cards (`ProjectOverviewCard`, `TaskNotificationCard`, `TeamActivityCard`).
- **Dashboard Preview (`DashboardPreview.jsx`)**: Static workspace window showcase with scroll-linked 3D perspective.
- **How It Works (`HowItWorks.jsx`)**: Interactive 4-step workflow synced with an animated SVG donut chart.
- **Role Experiences (`RolesCarousel.jsx`)**: Auto-sliding 3D coverflow carousel for all five roles with drag, keyboard, pagination, autoplay toggle, and an instant **Grid view** switch.
- **FAQ (`FaqSection.jsx`) & Footer (`Footer.jsx`)**: Smooth animated accordion and compact footer with a scroll-linked gradient `BIZTASK` watermark.

### Application Routes

| Experience | Prefix / Path | Routes |
|---|---|---|
| **Landing Page** | `/` | `/` (`#top`, `#dashboard-preview`, `#how`, `#roles`, `#faq`) |
| **Login Page** | `/login` | `/login` (Sign In, Forgot Password, First-Login Password Change) |
| **Portal 01 · Super Admin** | `/` | `/dashboard`, `/tasks`, `/employees`, `/teams`, `/clients`, `/sales-pipeline`, `/meetings`, `/content-calendar`, `/attendance`, `/reviews-reports`, `/invoices-finance`, `/growth-analytics`, `/activity-logs`, `/settings`, `/profile` |
| **Portal 02 · Admin** | `/admin` | `/admin/dashboard`, `/admin/tasks`, `/admin/employees`, `/admin/teams`, `/admin/clients`, `/admin/sales-pipeline`, `/admin/meetings`, `/admin/content-calendar`, `/admin/attendance`, `/admin/reviews-reports`, `/admin/invoices-finance`, `/admin/growth-analytics`, `/admin/activity-logs`, `/admin/settings`, `/admin/profile` |
| **Portal 03 · Team Lead** | `/team-lead` | `/team-lead/dashboard`, `/team-lead/my-tasks`, `/team-lead/team-tasks`, `/team-lead/my-team`, `/team-lead/task-reviews`, `/team-lead/attendance`, `/team-lead/daily-reports`, `/team-lead/meetings`, `/team-lead/content-calendar`, `/team-lead/projects-clients`, `/team-lead/team-analytics`, `/team-lead/settings`, `/team-lead/profile` |
| **Portal 04 · Employee** | `/employee` | `/employee/dashboard`, `/employee/my-tasks`, `/employee/submissions`, `/employee/daily-report`, `/employee/attendance`, `/employee/meetings`, `/employee/content-calendar`, `/employee/my-team`, `/employee/settings`, `/employee/profile` |
| **Portal 05 · Client** | `/client` | `/client/dashboard`, `/client/work-requests`, `/client/reviews-notes`, `/client/invoices`, `/client/content-calendar`, `/client/growth`, `/client/meetings`, `/client/settings`, `/client/profile` |

---

## Backend API Endpoints

| Method | Endpoint | Auth | Notes |
|---|---|---|---|
| `GET` | `/` | Public | Health check (`BizTask Backend is running!`) |
| `POST` | `/api/auth/login` | Public (rate-limited: 5 req / 15 min) | Authenticates user and returns JWT |
| `POST` | `/api/auth/change-password` | Bearer JWT (`verifyToken`) | Updates user password |

---

## Development-Only Mock Auth (`import.meta.env.DEV`)

When running `npm run dev` in `frontend/biztask/`, mock authentication and quick-preview role buttons are available on `/login` (gated behind `import.meta.env.DEV` and excluded from production builds):

| Role | Mock Email | Dev Test Passcode |
|---|---|---|
| Super Admin | `aarav.mehta@bizleap.in` | `BizTask@Dev` |
| Admin | `kavya.nair@bizleap.in` | `BizTask@Dev` |
| Team Lead | `riya.kulkarni@bizleap.in` | `BizTask@Dev` |
| Employee | `karan.nair@bizleap.in` | `BizTask@Dev` |
| Client | `nikhil.malhotra@northstarretail.in` | `BizTask@Dev` |

Session state is stored in `sessionStorage` (`biztask_dev_session`) during development, cleared on **Logout**, and enforced across portals via `resolveAuthenticatedPortalRoute`.

---

## Notes & Pending Integration

- **In-memory portal data**: Non-auth portal modules (tasks, employees, teams, clients, sales pipeline, meetings, content calendar, attendance, reviews, invoices, growth analytics, and activity logs) currently run on shared mock datasets in `frontend/biztask/src/data/`.
- **Production integration**: Connect the remaining REST APIs, role-based access enforcement, file/deliverable storage, report exports, real-time notifications, and scheduled reminders to the backend.
- **Root cleanup note**: If a leftover `node_modules/` folder still exists at the repository root from an earlier setup, stop any running terminal/dev server locking files inside it and remove it—only `frontend/biztask/node_modules/` and `backend/node_modules/` are needed.
