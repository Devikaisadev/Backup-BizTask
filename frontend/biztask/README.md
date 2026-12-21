# BizTask — Frontend Platform (BizLeap)

Centralized business management frontend built with **React 19**, **Vite**, and **Tailwind CSS** across a public Landing Page (`/`), Login Page (`/login`), and five role-based portals (**Super Admin**, **Admin**, **Team Lead**, **Employee**, and **Client**).

## Setup & Scripts

```bash
npm install          # Install dependencies
npm run dev          # Start Vite development server (enables dev-only mock auth)
npx oxlint src       # Lint application source
npm run build        # Production build to dist/
npm run preview      # Preview production build
```

## Folder Structure

- `public/` — Static branding & landing images (`biztask-logo.png`, `assets/biztask-logo.png`, `hero-crm-1.jpg`–`5.jpg`)
- `src/components/` — Reusable layout (`DashboardLayout`, `Sidebar`, `Header`), KPI cards, drawers, calendars, and module UI components
- `src/config/` — Role-based navigation (`navigation.js`) and development-only mock session profiles (`mockSession.js`)
- `src/data/` — Shared mock datasets & calculations (tasks, employees, teams, clients, leads, meetings, content calendar, attendance, reviews, invoices, growth metrics, activity logs, notifications, user access)
- `src/pages/` — Landing Page (`LandingPage.jsx`, `landing/*`), Login Page (`LoginPage.jsx`), and all five portal module pages
- `src/styles/` — Scoped public stylesheets (`landing.css` under `.landing-root`, `login.css` under `.login-root`)
- `integration/` — Original ZIP archives (`BizTask landing.zip`, `biztask-(frontend).zip`) and extracted reference folders (`landing-page/`, `login-frontend/`), kept excluded from Git via `.gitignore`

## Routes

| Experience | Prefix / Path | Routes |
|---|---|---|
| **Landing Page** | `/` | `/` (`#top`, `#features`, `#how`, `#roles`, `#benefits`, `#faq`, `#contact`) |
| **Login Page** | `/login` | `/login` (Sign In, Forgot Password, First-Login Password Change) |
| **Portal 01 · Super Admin** | `/` | `/dashboard`, `/tasks`, `/employees`, `/teams`, `/clients`, `/sales-pipeline`, `/meetings`, `/content-calendar`, `/attendance`, `/reviews-reports`, `/invoices-finance`, `/growth-analytics`, `/activity-logs`, `/settings`, `/profile` |
| **Portal 02 · Admin** | `/admin` | `/admin/dashboard`, `/admin/tasks`, `/admin/employees`, `/admin/teams`, `/admin/clients`, `/admin/sales-pipeline`, `/admin/meetings`, `/admin/content-calendar`, `/admin/attendance`, `/admin/reviews-reports`, `/admin/invoices-finance`, `/admin/growth-analytics`, `/admin/activity-logs`, `/admin/settings`, `/admin/profile` |
| **Portal 03 · Team Lead** | `/team-lead` | `/team-lead/dashboard`, `/team-lead/my-tasks`, `/team-lead/team-tasks`, `/team-lead/my-team`, `/team-lead/task-reviews`, `/team-lead/attendance`, `/team-lead/daily-reports`, `/team-lead/meetings`, `/team-lead/content-calendar`, `/team-lead/projects-clients`, `/team-lead/team-analytics`, `/team-lead/settings`, `/team-lead/profile` |
| **Portal 04 · Employee** | `/employee` | `/employee/dashboard`, `/employee/my-tasks`, `/employee/submissions`, `/employee/daily-report`, `/employee/attendance` *(legacy `/attendance-history` and `/leave-wfh` redirect to tabs)*, `/employee/meetings`, `/employee/content-calendar`, `/employee/my-team`, `/employee/settings`, `/employee/profile` |
| **Portal 05 · Client** | `/client` | `/client/dashboard`, `/client/work-requests`, `/client/reviews-notes`, `/client/invoices`, `/client/content-calendar`, `/client/growth`, `/client/meetings`, `/client/settings`, `/client/profile` |

## Development-Only Testing (`import.meta.env.DEV`)

Mock authentication and quick-preview role buttons on `/login` are **strictly gated behind `import.meta.env.DEV`** and tree-shaken out of production builds:

| Role | Mock Email | Dev Test Passcode |
|---|---|---|
| Super Admin | `aarav.mehta@bizleap.in` | `BizTask@Dev` |
| Admin | `kavya.nair@bizleap.in` | `BizTask@Dev` |
| Team Lead | `riya.kulkarni@bizleap.in` | `BizTask@Dev` |
| Employee | `karan.nair@bizleap.in` | `BizTask@Dev` |
| Client | `nikhil.malhotra@northstarretail.in` | `BizTask@Dev` |

Session state is stored in `sessionStorage` (`biztask_dev_session`) during development, cleared on **Logout**, and enforced across portals via `resolveAuthenticatedPortalRoute`.

## Mock vs. Pending Backend Integration

All UI workflows, filters, drawers, calendars, and KPI calculations currently run on shared in-memory mock data (`src/data/*`). Production deployment requires connecting the backend stack (`Node.js` + `Express.js`, `Neon PostgreSQL` + `Prisma`, `Redis` + `BullMQ`, `Cassandra`):

- **Authentication & RBAC**: Pass `authenticatedSession` (`{ role, user, mustChangePassword }`) and `onSessionLogout` to `App`, and wire `onBackendLogin`, `onBackendForgotPassword`, and `onBackendFirstLoginPasswordChange` in `LoginPage`. Enforce RBAC, protected Super Admin/Admin account rules, and first-login password updates server-side.
- **Core REST APIs**: Tasks & multi-stage approvals, Employees & Teams, Clients & Google Forms/Sheets onboarding sync, Sales Pipeline, Meetings, Shared Content Calendar, Attendance & Leave (with 24-hour photo TTL and GPS retention), Daily Reports, Invoices & Payments, Growth Metrics, and Activity Logs.
- **File Uploads & Exports**: Private object storage for deliverables, profile photos, and check-in photos; `ExcelJS` & `PDFKit` for report/invoice exports.
- **Real-Time & Scheduled Jobs**: `Socket.IO` for live notifications/reminders and `BullMQ` + `WhatsApp Business Cloud API` for the 7:00 PM missing daily report reminder.
